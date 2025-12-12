const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3001;

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.use(cors());
app.use(express.json());

// Route generation with truck restrictions
app.post('/api/routes/generate', async (req, res) => {
  try {
    const { truckId, origin, destination } = req.body;
    
    // Get truck specifications
    const { data: truck } = await supabase
      .from('trucks')
      .select('*')
      .eq('id', truckId)
      .single();

    // Generate multiple route options
    const routes = await generateTruckRoutes(origin, destination, truck);
    
    // Save routes to database
    const { data: savedRoute } = await supabase
      .from('routes')
      .insert({
        truck_id: truckId,
        origin,
        destination,
        routes: routes,
        created_at: new Date()
      })
      .select()
      .single();

    res.json({ success: true, routes, routeId: savedRoute.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update live location
app.post('/api/tracking/update', async (req, res) => {
  try {
    const { truckId, latitude, longitude, speed, heading } = req.body;
    
    const { data } = await supabase
      .from('live_tracking')
      .upsert({
        truck_id: truckId,
        latitude,
        longitude,
        speed,
        heading,
        timestamp: new Date()
      })
      .select()
      .single();

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get truck stops with facilities
app.get('/api/truck-stops', async (req, res) => {
  try {
    const { lat, lng, radius = 50 } = req.query;
    
    const { data } = await supabase
      .from('truck_stops')
      .select('*')
      .gte('latitude', parseFloat(lat) - radius/111)
      .lte('latitude', parseFloat(lat) + radius/111)
      .gte('longitude', parseFloat(lng) - radius/111)
      .lte('longitude', parseFloat(lng) + radius/111);

    res.json({ success: true, truckStops: data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function generateTruckRoutes(origin, destination, truck) {
  // Simulate route generation with restrictions
  const baseRoutes = [
    {
      id: 1,
      name: "Fastest Route",
      distance: "450 km",
      duration: "5h 30m",
      warnings: [],
      coordinates: [[44.4268, 26.1025], [46.7712, 23.6236]]
    },
    {
      id: 2,
      name: "Truck-Friendly Route",
      distance: "485 km", 
      duration: "6h 15m",
      warnings: ["Avoids low bridges", "Truck stops available"],
      coordinates: [[44.4268, 26.1025], [45.2, 25.5], [46.7712, 23.6236]]
    },
    {
      id: 3,
      name: "Scenic Route",
      distance: "520 km",
      duration: "7h 00m",
      warnings: ["Bridge height limit 4.2m at km 245", "Weight restriction 40t"],
      coordinates: [[44.4268, 26.1025], [45.8, 24.8], [46.7712, 23.6236]]
    }
  ];

  // Filter routes based on truck specifications
  return baseRoutes.map(route => ({
    ...route,
    compatible: checkRouteCompatibility(route, truck),
    restrictions: getRouteRestrictions(route, truck)
  }));
}

function checkRouteCompatibility(route, truck) {
  // Check if truck can use this route
  if (truck.height > 4.2 && route.id === 3) return false;
  if (truck.weight > 40000 && route.id === 3) return false;
  return true;
}

function getRouteRestrictions(route, truck) {
  const restrictions = [];
  if (truck.height > 4.2 && route.id === 3) {
    restrictions.push("Height restriction: Bridge at km 245 (4.2m limit)");
  }
  if (truck.weight > 40000 && route.id === 3) {
    restrictions.push("Weight restriction: 40t limit on this route");
  }
  return restrictions;
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});