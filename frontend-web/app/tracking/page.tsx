'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [tracking, setTracking] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = () => {
    if (!trackingCode.trim()) {
      alert("Veuillez entrer un code de suivi");
      return;
    }
    
    setLoading(true);
    
    // Simulation de suivi (à remplacer par appel API)
    setTimeout(() => {
      setTracking({
        code: trackingCode,
        status: 'en_transit',
        statusText: 'En transit',
        location: 'Abidjan - Gare d\'Adjamé',
        estimatedDelivery: '2026-04-02',
        steps: [
          { date: '2026-03-28 08:00', status: 'Collecté', location: 'Abidjan', completed: true },
          { date: '2026-03-28 10:30', status: 'En transit', location: 'Abidjan - Gare', completed: true },
          { date: '2026-03-29 14:00', status: 'Arrivée', location: 'Bouaké', completed: false },
          { date: '2026-03-29 16:00', status: 'Livré', location: 'Bouaké - Gare Sud', completed: false }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <header className="bg-white shadow-sm sticky top-0">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IVOIREPASS" width={40} height={40} />
            <h1 className="text-xl font-bold">IVOIRE<span className="text-orange-500">PASS</span></h1>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="text-gray-600">Accueil</Link>
            <Link href="/companies" className="text-gray-600">Compagnies</Link>
          </nav>
        </div>
      </header>
<Link href="/tracking" className="text-gray-600 hover:text-orange-500">Suivi</Link>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-2">Suivi de colis</h1>
        <p className="text-center text-gray-500 mb-8">Entrez votre code de suivi</p>
        
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Ex: IVP123456"
              className="flex-1 p-4 border rounded-xl focus:ring-2 focus:ring-orange-500"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
            />
            <button
              onClick={handleTrack}
              disabled={loading}
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600"
            >
              {loading ? '...' : 'Suivre'}
            </button>
          </div>
        </div>
        
        {tracking && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
              <div>
                <p className="text-sm text-gray-500">Code</p>
                <p className="text-xl font-bold text-orange-500">{tracking.code}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Statut</p>
                <p className="font-semibold text-green-600">{tracking.statusText}</p>
              </div>
            </div>
            
            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500">Localisation</p>
              <p className="font-semibold">{tracking.location}</p>
              <p className="text-sm text-gray-500 mt-2">Livraison estimée: {tracking.estimatedDelivery}</p>
            </div>
            
            <div className="space-y-4">
              {tracking.steps.map((step: any, idx: number) => (
                <div key={idx} className="flex gap-4">
                  <div className="relative">
                    <div className={`w-4 h-4 rounded-full mt-1 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    {idx !== tracking.steps.length - 1 && <div className={`absolute top-5 left-1.5 w-0.5 h-12 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>}
                  </div>
                  <div className="flex-1 pb-6">
                    <p className="font-medium">{step.status}</p>
                    <p className="text-sm text-gray-500">{step.location}</p>
                    <p className="text-xs text-gray-400">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}