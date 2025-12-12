/*
  # Truck Routing System Schema

  1. New Tables
    - `truck_specifications` - Detailed truck specs for routing
    - `routes` - Generated routes with alternatives
    - `route_restrictions` - Bridge/road restrictions
    - `live_tracking` - Real-time GPS tracking
    - `truck_stops` - Truck stops with facilities

  2. Security
    - Enable RLS on all tables
    - Add policies for different user roles
*/

-- Truck specifications for routing
CREATE TABLE IF NOT EXISTS truck_specifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  truck_id uuid REFERENCES trucks(id) ON DELETE CASCADE,
  height numeric(4,2) NOT NULL, -- meters
  width numeric(4,2) NOT NULL,
  length numeric(5,2) NOT NULL,
  max_weight integer NOT NULL, -- kg
  axle_count integer DEFAULT 2,
  hazmat_certified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Generated routes with alternatives
CREATE TABLE IF NOT EXISTS routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  truck_id uuid REFERENCES trucks(id) ON DELETE CASCADE,
  origin text NOT NULL,
  destination text NOT NULL,
  routes jsonb NOT NULL, -- Array of route options
  selected_route_id integer,
  status text DEFAULT 'planned' CHECK (status IN ('planned', 'active', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Route restrictions (bridges, tunnels, weight limits)
CREATE TABLE IF NOT EXISTS route_restrictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location_lat numeric(10,8) NOT NULL,
  location_lng numeric(11,8) NOT NULL,
  restriction_type text NOT NULL CHECK (restriction_type IN ('height', 'weight', 'width', 'hazmat')),
  limit_value numeric(10,2) NOT NULL,
  description text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Real-time GPS tracking
CREATE TABLE IF NOT EXISTS live_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  truck_id uuid REFERENCES trucks(id) ON DELETE CASCADE,
  latitude numeric(10,8) NOT NULL,
  longitude numeric(11,8) NOT NULL,
  speed numeric(5,2) DEFAULT 0, -- km/h
  heading numeric(5,2), -- degrees
  altitude numeric(8,2), -- meters
  timestamp timestamptz DEFAULT now(),
  UNIQUE(truck_id) -- Only one current location per truck
);

-- Truck stops with facilities
CREATE TABLE IF NOT EXISTS truck_stops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  latitude numeric(10,8) NOT NULL,
  longitude numeric(11,8) NOT NULL,
  address text,
  facilities jsonb DEFAULT '{}', -- {restrooms: true, showers: true, fuel: true, food: true}
  rating numeric(2,1) DEFAULT 0,
  phone text,
  hours_operation text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE truck_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE route_restrictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE truck_stops ENABLE ROW LEVEL SECURITY;

-- Policies for truck_specifications
CREATE POLICY "Users can manage their truck specs"
  ON truck_specifications
  FOR ALL
  TO authenticated
  USING (
    truck_id IN (
      SELECT id FROM trucks WHERE 
      (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin' OR
      id IN (SELECT truck_id FROM trips WHERE driver_id = auth.uid())
    )
  );

-- Policies for routes
CREATE POLICY "Users can manage their routes"
  ON routes
  FOR ALL
  TO authenticated
  USING (
    truck_id IN (
      SELECT id FROM trucks WHERE 
      (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin' OR
      id IN (SELECT truck_id FROM trips WHERE driver_id = auth.uid())
    )
  );

-- Policies for live_tracking
CREATE POLICY "Users can track their trucks"
  ON live_tracking
  FOR ALL
  TO authenticated
  USING (
    truck_id IN (
      SELECT id FROM trucks WHERE 
      (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin' OR
      id IN (SELECT truck_id FROM trips WHERE driver_id = auth.uid())
    )
  );

-- Public read access for restrictions and truck stops
CREATE POLICY "Public read access for restrictions"
  ON route_restrictions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Public read access for truck stops"
  ON truck_stops
  FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample data
INSERT INTO route_restrictions (name, location_lat, location_lng, restriction_type, limit_value, description) VALUES
('Golden Gate Bridge', 37.8199, -122.4783, 'height', 4.2, 'Height limit 4.2m'),
('Bay Bridge', 37.7983, -122.3778, 'weight', 40000, 'Weight limit 40 tons'),
('Tunnel Poarta Albă', 44.2619, 28.4136, 'height', 3.8, 'Height limit 3.8m');

INSERT INTO truck_stops (name, latitude, longitude, address, facilities) VALUES
('OMV Truck Stop Bucharest', 44.4268, 26.1025, 'DN1, Bucharest', '{"restrooms": true, "showers": true, "fuel": true, "food": true}'),
('Petrom Cluj', 46.7712, 23.6236, 'Calea Turzii, Cluj-Napoca', '{"restrooms": true, "fuel": true, "food": false}'),
('Rompetrol Constanta', 44.1598, 28.6348, 'A2, Constanta', '{"restrooms": true, "showers": true, "fuel": true, "food": true}');