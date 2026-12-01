import React, { useState } from 'react'
import { MapPin, Clock, Phone, Sparkles, ArrowUpRight } from 'lucide-react'
import { BOUTIQUES } from '@/data/optica-data'

export const BoutiqueLocator: React.FC<{ onBookExam: (city?: string) => void }> = ({ onBookExam }) => {
  const [selectedCity, setSelectedCity] = useState(BOUTIQUES[0].city)
  const currentBoutique = BOUTIQUES.find((b) => b.city === selectedCity) || BOUTIQUES[0]

  return (
    <section id="stores" className="py-24 bg-[#efe9df] text-[#171412] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#171412]/15 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff4829]" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#77716e]">
                Global Atelier Network
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase font-['Inter',sans-serif] tracking-tight">
              Flagship Boutiques
            </h2>
          </div>
          <p className="max-w-md text-[#77716e] text-sm leading-relaxed">
            Every Optica boutique houses a dedicated diagnostic darkroom, bespoke titanium fitting bench, and master frame polisher.
          </p>
        </div>

        {/* City Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {BOUTIQUES.map((b) => (
            <button
              key={b.city}
              onClick={() => setSelectedCity(b.city)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCity === b.city
                  ? 'bg-[#171412] text-[#f6f4f0] shadow-md'
                  : 'bg-[#f6f4f0] text-[#171412] hover:bg-white border border-[#171412]/10'
              }`}
            >
              {b.city}
            </button>
          ))}
        </div>

        {/* Boutique Card */}
        <div className="bg-[#f6f4f0] rounded-3xl p-8 sm:p-14 border border-[#171412]/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#ff4829] uppercase tracking-widest">
                {currentBoutique.district}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase font-['Inter',sans-serif] mt-1">
                Optica {currentBoutique.city} Atelier
              </h3>
            </div>

            <div className="space-y-4 text-sm text-[#77716e]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#ff4829] shrink-0 mt-0.5" />
                <span className="text-[#171412] font-medium">{currentBoutique.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#ff4829] shrink-0 mt-0.5" />
                <span>{currentBoutique.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#ff4829] shrink-0 mt-0.5" />
                <span className="font-mono">{currentBoutique.phone}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#efe9df] border border-[#171412]/10 text-xs">
              <span className="font-semibold text-[#171412] block mb-1">Diagnostic Capacity:</span>
              <span className="text-[#77716e]">{currentBoutique.suites}</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => onBookExam(currentBoutique.city)}
                className="px-8 py-3.5 rounded-full bg-[#171412] text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#ff4829] transition-colors flex items-center gap-2 shadow-md"
              >
                <span>Reserve Consultation at {currentBoutique.city}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-[#efe9df] border border-[#171412]/10 relative shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
              alt={`Optica ${currentBoutique.city} Flagship Atelier`}
              className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono flex justify-between">
              <span>{currentBoutique.city.toUpperCase()} FLAGSHIP</span>
              <span className="text-[#ff4829]">OPEN TODAY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BoutiqueLocator
