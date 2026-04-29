const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Import Routes
const authRoutes = require('./routes/auth.routes');
const alertRoutes = require('./routes/alert.routes');
const safetyRoutes = require('./routes/safety.routes');
const routeRoutes = require('./routes/route.routes');
const communityRoutes = require('./routes/community.routes');
const evidenceRoutes = require('./routes/evidence.routes');
const wearableRoutes = require('./routes/wearable.routes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/safety', safetyRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/evidence', evidenceRoutes);
app.use('/api/wearable', wearableRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

module.exports = app;
