const Trip = require('../models/Trip');
const Booking = require('../models/Booking');

class TripController {
  static async search(req, res) {
    try {
      const { departure, arrival, date } = req.query;
      
      if (!departure || !arrival || !date) {
        return res.status(400).json({ error: 'Veuillez fournir départ, arrivée et date' });
      }
      
      const trips = await Trip.search({ departure, arrival, date });
      
      res.json({ success: true, count: trips.length, trips });
    } catch (error) {
      console.error('Erreur recherche:', error);
      res.status(500).json({ error: 'Erreur lors de la recherche' });
    }
  }
  
  static async getById(req, res) {
    try {
      const trip = await Trip.findById(req.params.id);
      if (!trip) {
        return res.status(404).json({ error: 'Trajet non trouvé' });
      }
      res.json({ success: true, trip });
    } catch (error) {
      console.error('Erreur:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération' });
    }
  }
  
  static async bookSeats(req, res) {
    try {
      const { seats } = req.body;
      const tripId = req.params.id;
      const userId = req.user.id;
      
      if (!seats || !seats.length) {
        return res.status(400).json({ error: 'Veuillez sélectionner des sièges' });
      }
      
      const trip = await Trip.findById(tripId);
      if (!trip) {
        return res.status(404).json({ error: 'Trajet non trouvé' });
      }
      
      const totalAmount = seats.length * trip.price_normal;
      
      const reservation = await Booking.create({
        user_id: userId,
        trip_id: tripId,
        seats,
        total_amount: totalAmount
      });
      
      res.json({ success: true, message: 'Réservation réussie', booking: reservation });
    } catch (error) {
      console.error('Erreur réservation:', error);
      res.status(500).json({ error: 'Erreur lors de la réservation' });
    }
  }
}

module.exports = TripController;
