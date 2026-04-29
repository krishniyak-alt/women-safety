const axios = require('axios');
const Route = require('../models/Route');

exports.getSafeRoute = async (req, res) => {
  const { origin, destination } = req.body;

  try {
    // 1. Fetch route from OSRM (Open Source Routing Machine)
    // Format: [lng,lat];[lng,lat]
    const osrmUrl = `http://router.project-osrm.org/route/v1/walking/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&steps=true`;
    
    const response = await axios.get(osrmUrl);
    
    if (!response.data.routes || response.data.routes.length === 0) {
      return res.status(404).json({ success: false, error: 'No route found' });
    }

    const routeData = response.data.routes[0];
    const coordinates = routeData.geometry.coordinates; // [[lng, lat], ...]

    // 2. Safety analysis (Simulated for demo)
    // In a real app, you'd check crime databases, lighting data, etc.
    const analyzedPath = coordinates.map((coord, index) => {
      // Random safety score for demo purposes
      const baseScore = Math.floor(Math.random() * 40) + 60;
      return {
        lng: coord[0],
        lat: coord[1],
        safetyScore: index % 10 === 0 ? baseScore - 30 : baseScore, // Some spots are "risky"
        riskType: index % 10 === 0 ? 'Low Lighting' : 'None'
      };
    });

    const route = await Route.create({
      userId: req.user._id,
      origin,
      destination,
      suggestedPath: analyzedPath,
      distanceMeters: routeData.distance,
      estimatedMinutes: Math.round(routeData.duration / 60),
      totalSafetyRating: 82, // Aggregated score
      crimeRiskScore: 12,
      lightingScore: 88,
      crowdScore: 75
    });

    res.json({ success: true, data: route });
  } catch (error) {
    console.error('Routing Error:', error.message);
    res.status(500).json({ success: false, error: 'Routing service unavailable' });
  }
};
