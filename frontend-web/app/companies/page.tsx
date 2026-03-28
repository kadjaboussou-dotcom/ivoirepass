import Link from "next/link"
import Image from "next/image"

export default function CompaniesPage() {
  const companies = [
    { id: 1, name: "UTB", category: "Interurbain" },
    { id: 2, name: "STC", category: "Interurbain" },
    { id: 3, name: "OT-CI", category: "Interurbain" },
    { id: 4, name: "SOTRA", category: "Urbain" },
    { id: 5, name: "Yango", category: "Urbain" },
    { id: 6, name: "Bolloré Logistics", category: "Logistique" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="IVOIREPASS" width={40} height={40} />
            <span className="font-bold text-xl">IVOIRE<span className="text-orange-500">PASS</span></span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="text-gray-600">Accueil</Link>
            <Link href="/companies" className="text-orange-500 font-bold">Compagnies</Link>
            <Link href="/login" className="bg-orange-500 text-white px-4 py-2 rounded-lg">Connexion</Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-8">Nos Compagnies Partenaires</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div key={company.id} className="bg-white p-6 rounded-2xl shadow-md text-center">
              <div className="text-4xl mb-3">
                {company.category === "Interurbain" && "🚍"}
                {company.category === "Urbain" && "🚌"}
                {company.category === "Logistique" && "📦"}
              </div>
              <h3 className="font-bold text-lg">{company.name}</h3>
              <p className="text-sm text-gray-500">{company.category}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}