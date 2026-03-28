"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

// Données des compagnies
const interurbanCompanies = [
  { id: 1, name: "UTB (Union des Transports de Bouaké)", category: "interurbain", cities: ["Bouaké", "Abidjan", "Yamoussoukro"] },
  { id: 2, name: "SBTA (Société de Transport d'Agboville)", category: "interurbain", cities: ["Agboville", "Abidjan"] },
  { id: 3, name: "AVS (Abidjan Voyageurs Services)", category: "interurbain", cities: ["Abidjan", "Bouaké", "Korhogo"] },
  { id: 4, name: "TSR (Transport San-wi de la Région)", category: "interurbain", cities: ["San-Pedro", "Abidjan"] },
  { id: 5, name: "JET Express", category: "interurbain", cities: ["Abidjan", "Yamoussoukro"] },
  { id: 6, name: "GTI (Groupement des Transporteurs de l'Indénié)", category: "interurbain", cities: ["Abengourou", "Abidjan"] },
  { id: 7, name: "OT-CI (Organisation des Transporteurs de Côte d'Ivoire)", category: "interurbain", cities: ["Abidjan", "Bouaké", "Daloa"] },
  { id: 8, name: "SIDO", category: "interurbain", cities: ["Abidjan", "Man"] },
  { id: 9, name: "ART (Avenir du Réseau de Transport)", category: "interurbain", cities: ["Abidjan", "Korhogo"] },
  { id: 10, name: "ETV (Entreprise de Transport de Voyageurs)", category: "interurbain", cities: ["Abidjan", "Gagnoa"] },
  { id: 11, name: "SHT (Société Haïdara de Transport)", category: "interurbain", cities: ["Abidjan", "Bouaké"] },
  { id: 12, name: "OCEAN CI TRANSPORT", category: "interurbain", cities: ["Aboisso", "Abengourou", "Abidjan"] },
  { id: 13, name: "Nour Transport", category: "interurbain", cities: ["Abidjan", "Daloa"] },
  { id: 14, name: "Diarra Transport", category: "interurbain", cities: ["Abidjan", "San-Pedro"] },
  { id: 15, name: "TMC (Transport Massa de Côte d'Ivoire)", category: "interurbain", cities: ["Abidjan", "Yamoussoukro"] },
  { id: 16, name: "STB (Société de Transport de Bondoukou)", category: "interurbain", cities: ["Bondoukou", "Abidjan"] },
  { id: 17, name: "Fama Transport", category: "interurbain", cities: ["Abidjan", "Man"] }
]

const urbanCompanies = [
  { id: 18, name: "SOTRA (Société des Transports Abidjanais)", category: "urbain", cities: ["Abidjan"] },
  { id: 19, name: "STL (Société de Transport Lagunaire)", category: "urbain", cities: ["Abidjan"] },
  { id: 20, name: "Citrans (Aquada)", category: "urbain", cities: ["Abidjan"] },
  { id: 21, name: "Yango", category: "urbain", cities: ["Abidjan", "Bouaké"] },
  { id: 22, name: "Uber", category: "urbain", cities: ["Abidjan"] },
  { id: 23, name: "Heetch", category: "urbain", cities: ["Abidjan"] }
]

const logisticsCompanies = [
  { id: 24, name: "Movis Côte d'Ivoire", category: "logistique", cities: [] },
  { id: 25, name: "Bolloré Transport & Logistics (AGL)", category: "logistique", cities: [] },
  { id: 26, name: "Fleet Control CI", category: "logistique", cities: [] },
  { id: 27, name: "Transport Pendis CI", category: "logistique", cities: [] },
  { id: 28, name: "General Express", category: "logistique", cities: [] },
  { id: 29, name: "Africa Trans-Logistics International", category: "logistique", cities: [] }
]

const allCompanies = [...interurbanCompanies, ...urbanCompanies, ...logisticsCompanies]

export default function CompaniesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const getFilteredCompanies = () => {
    if (selectedCategory === "interurbain") return interurbanCompanies
    if (selectedCategory === "urbain") return urbanCompanies
    if (selectedCategory === "logistique") return logisticsCompanies
    return allCompanies
  }

  const companies = getFilteredCompanies()

  const categories = [
    { id: "all", name: "Toutes", icon: "🏢", count: allCompanies.length },
    { id: "interurbain", name: "Interurbain", icon: "🚍", count: interurbanCompanies.length },
    { id: "urbain", name: "Urbain", icon: "🚌", count: urbanCompanies.length },
    { id: "logistique", name: "Logistique", icon: "📦", count: logisticsCompanies.length }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image 
                src="/logo.png"
                alt="IVOIREPASS"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                IVOIRE<span className="text-orange-500">PASS</span>
              </h1>
              <p className="text-xs text-gray-400 -mt-1">TRANSPORT & LIVRAISON</p>
            </div>
          </Link>
          <nav className="hidden md:flex gap-8 text-gray-600">
            <Link href="/" className="hover:text-orange-500 transition">Accueil</Link>
            <Link href="/trips" className="hover:text-orange-500 transition">Trajets</Link>
            <Link href="/companies" className="text-orange-500 font-semibold">Compagnies</Link>
            <Link href="/login" className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition">
              Connexion
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Nos <span className="text-orange-500">Compagnies</span> Partenaires
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les compagnies de transport qui font confiance à IVOIREPASS
          </p>
        </div>
      </section>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 mb-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-orange-50 border border-gray-200"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                selectedCategory === cat.id ? "bg-white/20" : "bg-gray-100"
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Companies Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div 
              key={company.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">
                    {company.category === "interurbain" && "🚍"}
                    {company.category === "urbain" && "🚌"}
                    {company.category === "logistique" && "📦"}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">{company.name}</h3>
                  <p className="text-xs text-gray-500 capitalize">{company.category}</p>
                </div>
              </div>
              
              {company.cities && company.cities.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {company.cities.slice(0, 3).map((city, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                      {city}
                    </span>
                  ))}
                  {company.cities.length > 3 && (
                    <span className="text-xs text-gray-400">+{company.cities.length - 3}</span>
                  )}
                </div>
              )}
              
              <button className="w-full mt-4 border border-orange-500 text-orange-500 py-2 rounded-xl text-sm font-semibold hover:bg-orange-500 hover:text-white transition">
                Voir les trajets
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="bg-white py-12 mt-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500">{allCompanies.length}</div>
              <p className="text-gray-500 text-sm">Compagnies</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{interurbanCompanies.length}</div>
              <p className="text-gray-500 text-sm">Interurbain</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{urbanCompanies.length}</div>
              <p className="text-gray-500 text-sm">Urbain</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{logisticsCompanies.length}</div>
              <p className="text-gray-500 text-sm">Logistique</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto text-center px-4">
          <p className="text-gray-400 text-sm">
            © 2026 IVOIREPASS & LIVRÉ. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}