'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [paymentMethod, setPaymentMethod] = useState('orange');
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState('');
  
  const amount = searchParams.get('amount') || '0';
  const confirmBooking = async () => {
  if (!selectedTrip) return;
  
  const totalAmount = selectedTrip.price_standard * passengers;
  const tripText = `${selectedTrip.departure_city} → ${selectedTrip.arrival_city}`;
  
  router.push(`/payment?amount=${totalAmount}&trip=${encodeURIComponent(tripText)}`);
};
  const bookingId = searchParams.get('bookingId') || '';
  const trip = searchParams.get('trip') || '';

  const handlePayment = async () => {
    if (!phone || phone.length < 10) {
      alert("Veuillez entrer un numéro de téléphone valide");
      return;
    }
    
    setLoading(true);
    
    // Simulation de paiement (à remplacer par appel API CinetPay)
    setTimeout(() => {
      setLoading(false);
      alert(`✅ Paiement de ${parseInt(amount).toLocaleString()} FCFA effectué avec succès !\n📱 Numéro: ${phone}\n🔑 Code de réservation: IVP${Math.floor(Math.random() * 1000000)}`);
      router.push('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="IVOIREPASS" width={40} height={40} />
            <h1 className="text-xl font-bold">IVOIRE<span className="text-orange-500">PASS</span></h1>
          </Link>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h1 className="text-2xl font-bold text-center mb-6">Paiement Mobile Money</h1>
          
          <div className="bg-orange-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600">Montant à payer</p>
            <p className="text-3xl font-bold text-orange-500">{parseInt(amount).toLocaleString()} FCFA</p>
            <p className="text-xs text-gray-500 mt-1">Trajet: {trip}</p>
          </div>
          
          <div className="space-y-4 mb-6">
            <p className="font-semibold">Choisissez votre opérateur</p>
            <div className="flex gap-3">
              <button
                onClick={() => setPaymentMethod('orange')}
                className={`flex-1 p-3 rounded-xl border-2 transition ${paymentMethod === 'orange' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
              >
                <span className="text-xl">📱</span>
                <p className="font-semibold text-sm">Orange Money</p>
              </button>
              <button
                onClick={() => setPaymentMethod('mtn')}
                className={`flex-1 p-3 rounded-xl border-2 transition ${paymentMethod === 'mtn' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
              >
                <span className="text-xl">📱</span>
                <p className="font-semibold text-sm">MTN Moov</p>
              </button>
              <button
                onClick={() => setPaymentMethod('wave')}
                className={`flex-1 p-3 rounded-xl border-2 transition ${paymentMethod === 'wave' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
              >
                <span className="text-xl">💳</span>
                <p className="font-semibold text-sm">Wave</p>
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de téléphone</label>
              <input
                type="tel"
                placeholder="01 23 45 67 89"
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-orange-500"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Format: 0102030405</p>
            </div>
          </div>
          
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? 'Traitement en cours...' : '💰 Payer maintenant'}
          </button>
          
          <button
            onClick={() => router.back()}
            className="w-full mt-3 text-gray-500 py-2 text-sm hover:text-gray-700"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}