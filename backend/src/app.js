const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

// Import routes
const authRoutes = require('./routes/auth');
const tripRoutes = require('./routes/trips');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');
const companyRoutes = require('./routes/companies');
const deliveryRoutes = require('./routes/deliveries');

dotenv.config();

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/deliveries', deliveryRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    uptime: process.uptime(),
    services: {
      database: 'pending',
      api: 'online'
    }
  });
});

// Welcome route
app.get('/', (req, res) => {
  res.json({
    name: 'IVOIREPASS & LIVRÉ',
    version: '1.0.0',
    description: 'Plateforme de réservation de transport en Côte d\'Ivoire',
    endpoints: {
      auth: '/api/auth',
      trips: '/api/trips',
      bookings: '/api/bookings',
      payments: '/api/payments',
      companies: '/api/companies',
      deliveries: '/api/deliveries'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

module.exports = app;
