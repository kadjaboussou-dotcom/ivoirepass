const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Données temporaires pour tester
const fakeTrips = [
  {
    id: 1,
    company_id: 1,
    company: { name: 'UTB' },
    departure_city: 'Abidjan',
    arrival_city: 'Bouaké',
    departure_time: '2026-04-01T08:00:00.000Z',
    arrival_time: '2026-04-01T12:30:00.000Z',
    price_standard: 5000,
    available_seats: 50
  },
  {
    id: 2,
    company_id: 2,
    company: { name: 'STC' },
    departure_city: 'Abidjan',
    arrival_city: 'Bouaké',
    departure_time: '2026-04-01T09:00:00.000Z',
    arrival_time: '2026-04-01T13:30:00.000Z',
    price_standard: 4500,
    available_seats: 45
  },
  {
    id: 3,
    company_id: 3,
    company: { name: 'OT-CI' },
    departure_city: 'Abidjan',
    arrival_city: 'Yamoussoukro',
    departure_time: '2026-04-01T07:30:00.000Z',
    arrival_time: '2026-04-01T12:00:00.000Z',
    price_standard: 4000,
    available_seats: 55
  }
];

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Recherche de trajets
app.get('/api/trips/search', async (req, res) => {
  try {
    const { departure, arrival, date } = req.query;
    
    console.log(`🔍 Recherche: ${departure} → ${arrival}, date: ${date}`);
    
    // Filtrer les trajets
    const filteredTrips = fakeTrips.filter(trip => 
      trip.departure_city === departure && 
      trip.arrival_city === arrival
    );
    
    console.log(`✅ ${filteredTrips.length} trajet(s) trouvé(s)`);
    res.json({ success: true, trips: filteredTrips });
  } catch (error) {
    console.error('❌ Erreur recherche:', error);
    res.status(400).json({ error: error.message });
  }
});

// Liste des compagnies
app.get('/api/companies', async (req, res) => {
  const companies = [
    { id: 1, name: 'UTB', commission_rate: 8.0, isActive: true },
    { id: 2, name: 'STC', commission_rate: 7.5, isActive: true },
    { id: 3, name: 'OT-CI', commission_rate: 8.5, isActive: true }
  ];
  res.json({ success: true, companies });
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║     🚀 IVOIREPASS & LIVRÉ - BACKEND 🚀               ║
  ╠═══════════════════════════════════════════════════════╣
  ║  📍 Serveur: http://localhost:${PORT}                  ║
  ║  📊 Health: http://localhost:${PORT}/health            ║
  ║  🎫 API: /api/trips/search                            ║
  ║  🏢 API: /api/companies                               ║
  ╚═══════════════════════════════════════════════════════╝
  `);
});