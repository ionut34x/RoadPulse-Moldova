/*
  # Create fleet management tables

  1. New Tables
    - `trucks`
      - `id` (uuid, primary key)
      - `truck_number` (text, unique)
      - `make` (text)
      - `model` (text)
      - `year` (integer)
      - `vin` (text, unique)
      - `status` (text) - active, maintenance, idle
      - `current_location` (text)
      - `mileage` (integer)
      - `fuel_level` (integer)
      - `last_maintenance` (date)
      - `next_maintenance` (date)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `trips`
      - `id` (uuid, primary key)
      - `truck_id` (uuid, foreign key)
      - `driver_id` (uuid, foreign key)
      - `origin` (text)
      - `destination` (text)
      - `distance` (integer)
      - `status` (text) - planned, in_transit, delivered, cancelled
      - `cargo_type` (text)
      - `cargo_weight` (text)
      - `estimated_departure` (timestamp)
      - `estimated_arrival` (timestamp)
      - `actual_departure` (timestamp)
      - `actual_arrival` (timestamp)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `expenses`
      - `id` (uuid, primary key)
      - `trip_id` (uuid, foreign key, nullable)
      - `truck_id` (uuid, foreign key)
      - `driver_id` (uuid, foreign key)
      - `expense_type` (text) - fuel, maintenance, tolls, food
      - `amount` (decimal)
      - `description` (text)
      - `location` (text)
      - `receipt_url` (text)
      - `status` (text) - pending, approved, rejected
      - `expense_date` (date)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for each role
*/

-- Trucks table
CREATE TABLE IF NOT EXISTS trucks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  truck_number text UNIQUE NOT NULL,
  make text NOT NULL,
  model text NOT NULL,
  year integer NOT NULL,
  vin text UNIQUE NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'idle')),
  current_location text,
  mileage integer DEFAULT 0,
  fuel_level integer DEFAULT 100 CHECK (fuel_level >= 0 AND fuel_level <= 100),
  last_maintenance date,
  next_maintenance date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE trucks ENABLE ROW LEVEL SECURITY;

-- Trips table
CREATE TABLE IF NOT EXISTS trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  truck_id uuid REFERENCES trucks(id) ON DELETE CASCADE,
  driver_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  origin text NOT NULL,
  destination text NOT NULL,
  distance integer DEFAULT 0,
  status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'in_transit', 'delivered', 'cancelled')),
  cargo_type text,
  cargo_weight text,
  estimated_departure timestamptz,
  estimated_arrival timestamptz,
  actual_departure timestamptz,
  actual_arrival timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE trips ENABLE ROW LEVEL SECURITY;

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid REFERENCES trips(id) ON DELETE SET NULL,
  truck_id uuid REFERENCES trucks(id) ON DELETE CASCADE,
  driver_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  expense_type text NOT NULL CHECK (expense_type IN ('fuel', 'maintenance', 'tolls', 'food', 'other')),
  amount decimal(10,2) NOT NULL,
  description text,
  location text,
  receipt_url text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  expense_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Policies for trucks
CREATE POLICY "All authenticated users can read trucks"
  ON trucks FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage trucks"
  ON trucks FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Policies for trips
CREATE POLICY "All authenticated users can read trips"
  ON trips FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Drivers can read their own trips"
  ON trips FOR SELECT
  TO authenticated
  USING (driver_id = auth.uid());

CREATE POLICY "Admins and dispatchers can manage trips"
  ON trips FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'dispatcher')
    )
  );

-- Policies for expenses
CREATE POLICY "Users can read expenses for their trucks/trips"
  ON expenses FOR SELECT
  TO authenticated
  USING (
    driver_id = auth.uid() OR 
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'dispatcher')
    )
  );

CREATE POLICY "Drivers can create expenses for their trips"
  ON expenses FOR INSERT
  TO authenticated
  WITH CHECK (driver_id = auth.uid());

CREATE POLICY "Admins can manage all expenses"
  ON expenses FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Updated_at triggers
CREATE TRIGGER update_trucks_updated_at
  BEFORE UPDATE ON trucks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trips_updated_at
  BEFORE UPDATE ON trips
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();