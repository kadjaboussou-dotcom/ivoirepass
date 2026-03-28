'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState({
    departure: '',
    arrival: '',
    date: '',
    passengers: 1
  });

  const cities = ['Abidjan', 'Bouaké', 'Yamoussoukro', 'San-Pedro', 'Korhogo', 'Daloa', 'Man'];

  const handleSearch = () => {
    console.log("🔍 Recherche:", search);
    
    if (!search.departure || !search.arrival) {
      alert("Veuillez choisir une ville de départ et d'arrivée");
      return;
    }
    
    const params = new URLSearchParams({
      departure: search.departure,
      arrival: search.arrival,
      date: search.date,
      passengers: search.passengers.toString()
    }).toString();
    
    console.log("🔗 Redirection vers:", `/trips?${params}`);
    router.push(`/trips?${params}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IVOIREPASS" width={40} height={40} />
            <h1 className="text-xl font-bold">IVOIRE<span className="text-orange-500">PASS</span></h1>
          </Link>
          <nav className="hidden md:flex gap-8 text-gray-600">
            <Link href="/" className="hover:text-orange-500">Accueil</Link>
            <Link href="/companies" className="hover:text-orange-500">Compagnies</Link>
            <Link href="/login" className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600">
              Connexion
            </Link>
          </nav>
        </div>
      </header>

      <section className="py-16 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-6">
            Voyagez et expédiez<br />
            <span className="text-orange-500">facilement en Côte d'Ivoire</span>
          </h1>
          <p className="text-gray-600 mb-10">
            Réservez vos billets de bus et envoyez vos colis. Paiement Mobile Money, suivi en temps réel.
          </p>

          <div className="bg-white rounded-3xl shadow-xl p-8 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-5">
              <div>
                <label className="block text-sm text-gray-500 mb-2">📍 Départ</label>
                <select
                  className="w-full p-3 bg-gray-100 rounded-xl"
                  value={search.departure}
                  onChange={(e) => setSearch({...search, departure: e.target.value})}
                >
                  <option value="">Sélectionner</option>
                  {cities.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-2">🎯 Arrivée</label>
                <select
                  className="w-full p-3 bg-gray-100 rounded-xl"
                  value={search.arrival}
                  onChange={(e) => setSearch({...search, arrival: e.target.value})}
                >
                  <option value="">Sélectionner</option>
                  {cities.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-2">📅 Date</label>
                <input
                  type="date"
                  className="w-full p-3 bg-gray-100 rounded-xl"
                  value={search.date}
                  onChange={(e) => setSearch({...search, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-2">👥 Passagers</label>
                <input
                  type="number"
                  min="1"
                  className="w-full p-3 bg-gray-100 rounded-xl"
                  value={search.passengers}
                 onChange={(e) => {
      const val = parseInt(e.target.value);
      setSearch({...search, passengers: isNaN(val) ? 1 : val});
    }}
  />
</div>
            </div>
            <button
              onClick={handleSearch}
              className="w-full mt-6 bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              🔍 RECHERCHER UN TRAJET
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <div className="text-3xl mb-2">🚌</div>
              <p className="font-bold">50+ Compagnies</p>
              <p className="text-sm text-gray-500">UTB, STC, OT-CI</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <div className="text-3xl mb-2">💳</div>
              <p className="font-bold">Mobile Money</p>
              <p className="text-sm text-gray-500">Orange, MTN, Wave</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <div className="text-3xl mb-2">📍</div>
              <p className="font-bold">Suivi GPS</p>
              <p className="text-sm text-gray-500">Temps réel</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <div className="text-3xl mb-2">📦</div>
              <p className="font-bold">Livraison</p>
              <p className="text-sm text-gray-500">Gare ou domicile</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="text-center">
          <p>© 2026 IVOIREPASS & LIVRÉ. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}