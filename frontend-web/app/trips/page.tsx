'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface Trip {
  id: number;
  company_id: number;
  company: { name: string };
  departure_city: string;
  arrival_city: string;
  departure_time: string;
  arrival_time: string;
  price_standard: number;
  available_seats: number;
}

export default function TripsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [passengers, setPassengers] = useState(1);

  const departure = searchParams.get('departure') || '';
  const arrival = searchParams.get('arrival') || '';
  const date = searchParams.get('date') || '';

  useEffect(() => {
    const fetchTrips = async () => {
      if (!departure || !arrival) {
        router.push('/');
        return;
      }

      try {
        const res = await fetch(`http://localhost:5000/api/trips/search?departure=${departure}&arrival=${arrival}&date=${date}`);
        const data = await res.json();
        
        console.log("📦 Données reçues:", data);
        
        if (data.success && data.trips) {
          setTrips(data.trips);
        }
      } catch (error) {
        console.error('❌ Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [departure, arrival, date, router]);

  const handleBooking = (trip: Trip) => {
    setSelectedTrip(trip);
    setShowBooking(true);
  };

  const confirmBooking = async () => {
    if (!selectedTrip) return;

    alert(`Réservation confirmée pour ${passengers} passager(s) !\nTrajet: ${selectedTrip.departure_city} → ${selectedTrip.arrival_city}\nPrix total: ${(selectedTrip.price_standard * passengers).toLocaleString()} FCFA`);
    setShowBooking(false);
    router.push('/');
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IVOIREPASS" width={40} height={40} />
            <h1 className="text-xl font-bold">IVOIRE<span className="text-orange-500">PASS</span></h1>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-orange-500">Accueil</Link>
            <Link href="/companies" className="text-gray-600 hover:text-orange-500">Compagnies</Link>
            <Link href="/login" className="bg-orange-500 text-white px-4 py-2 rounded-lg">Connexion</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-md">
          <h1 className="text-2xl font-bold mb-2">
            Trajets de <span className="text-orange-500">{departure}</span> à <span className="text-green-600">{arrival}</span>
          </h1>
          <div className="flex gap-4 text-sm text-gray-500">
            <span>📅 {date || "Date à définir"}</span>
          </div>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-orange-500 border-t-transparent"></div>
            <p className="mt-2 text-gray-500">Chargement des trajets...</p>
          </div>
        )}

        {!loading && trips.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <div className="text-5xl mb-4">🚍</div>
            <h3 className="text-xl font-semibold mb-2">Aucun trajet trouvé</h3>
            <p className="text-gray-500">Essayez une autre date ou destination</p>
            <button onClick={() => router.push('/')} className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600">
              Modifier la recherche
            </button>
          </div>
        )}

        {!loading && trips.length > 0 && (
          <div className="space-y-4">
            {trips.map((trip) => (
              <div key={trip.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🚍</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{trip.company?.name || `Compagnie ${trip.company_id}`}</h3>
                      <p className="text-sm text-gray-500">Standard</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="font-bold text-lg">{formatTime(trip.departure_time)}</p>
                    <p className="text-xs text-gray-400">Départ</p>
                  </div>

                  <div className="flex-1 text-center">
                    <div className="h-0.5 bg-gray-200 relative">
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-gray-400">→</div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="font-bold text-lg">{formatTime(trip.arrival_time)}</p>
                    <p className="text-xs text-gray-400">Arrivée</p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-500">{trip.price_standard.toLocaleString()} FCFA</p>
                    <p className="text-xs text-gray-400">{trip.available_seats} places</p>
                  </div>

                  <button onClick={() => handleBooking(trip)} className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition">
                    Réserver
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showBooking && selectedTrip && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4">Confirmer la réservation</h2>
            <div className="space-y-3 mb-6">
              <p><span className="font-semibold">Trajet :</span> {selectedTrip.departure_city} → {selectedTrip.arrival_city}</p>
              <p><span className="font-semibold">Départ :</span> {new Date(selectedTrip.departure_time).toLocaleString('fr-FR')}</p>
              <p><span className="font-semibold">Prix unitaire :</span> {selectedTrip.price_standard.toLocaleString()} FCFA</p>
              <div>
                <label className="block font-semibold mb-1">Nombre de passagers</label>
                <input type="number" min="1" max={selectedTrip.available_seats} value={passengers} onChange={(e) => setPassengers(parseInt(e.target.value))} className="w-full p-2 border rounded-lg" />
              </div>
              <div className="border-t pt-3 mt-3">
                <p className="font-bold text-lg">Total : <span className="text-orange-500">{(selectedTrip.price_standard * passengers).toLocaleString()} FCFA</span></p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowBooking(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300">Annuler</button>
              <button onClick={confirmBooking} className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600">Confirmer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}