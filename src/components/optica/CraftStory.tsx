import React from 'react'
import { ShieldCheck, Compass, Layers, Eye, Award, CheckCircle2 } from 'lucide-react'

export const CraftStory: React.FC = () => {
  return (
    <section id="craft" className="py-24 bg-[#f6f4f0] text-[#171412] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Eyebrow and Headline */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4829]" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#77716e]">
              Atelier Philosophy & Metallurgy
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase font-['Inter',sans-serif] tracking-tight">
            The Physics of Pure Perspective
          </h2>
          <p className="text-base text-[#77716e] mt-4 leading-relaxed">
            We reject mass injection molds. Optica frames are sculpted across two continents through slow craft traditions: metallurgy perfected in Sabae, Japan, and cellulose depth cured in Varese, Italy.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-[#efe9df] p-8 rounded-2xl border border-[#171412]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#171412] text-[#ff4829] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-['Inter',sans-serif] text-xl font-bold uppercase mb-2">
                Sabae Titanium
              </h3>
              <p className="text-xs font-semibold text-[#ff4829] tracking-wider uppercase mb-3">
                Fukui, Japan
              </p>
              <p className="text-xs text-[#77716e] leading-relaxed">
                Beta-titanium tempered under 300-ton hydraulic stamps. Monoblock temples with zero welding failure points, yielding frames under 14 grams.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#171412]/10 text-[11px] font-mono text-[#77716e]">
              TOLERANCE: ±0.02 MM
            </div>
          </div>

          <div className="bg-[#efe9df] p-8 rounded-2xl border border-[#171412]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#171412] text-[#ff4829] flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-['Inter',sans-serif] text-xl font-bold uppercase mb-2">
                Mazzucchelli 1849
              </h3>
              <p className="text-xs font-semibold text-[#ff4829] tracking-wider uppercase mb-3">
                Castiglione Olona, Italy
              </p>
              <p className="text-xs text-[#77716e] leading-relaxed">
                Organic cotton seed cellulose aged for 12 months in subterranean cellars. Tumbled for 72 hours in birch and pumice for deep liquid luster.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#171412]/10 text-[11px] font-mono text-[#77716e]">
              CURING CYCLE: 365 DAYS
            </div>
          </div>

          <div className="bg-[#efe9df] p-8 rounded-2xl border border-[#171412]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#171412] text-[#ff4829] flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-['Inter',sans-serif] text-xl font-bold uppercase mb-2">
                Wavefront Optics
              </h3>
              <p className="text-xs font-semibold text-[#ff4829] tracking-wider uppercase mb-3">
                Zeiss Partnership
              </p>
              <p className="text-xs text-[#77716e] leading-relaxed">
                1,500 corneal mapping coordinates calculated per pupil. High-index Abbe value lenses eliminate chromatic aberration and edge distortion.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#171412]/10 text-[11px] font-mono text-[#77716e]">
              CLARITY INDEX: 99.8%
            </div>
          </div>

          <div className="bg-[#efe9df] p-8 rounded-2xl border border-[#171412]/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#171412] text-[#ff4829] flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-['Inter',sans-serif] text-xl font-bold uppercase mb-2">
                Lifetime Care
              </h3>
              <p className="text-xs font-semibold text-[#ff4829] tracking-wider uppercase mb-3">
                Global Guarantee
              </p>
              <p className="text-xs text-[#77716e] leading-relaxed">
                Complimentary lifetime screwless hinge adjustments, ultrasonic bath cleansing, and nose-pad replacements at every worldwide flagship.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#171412]/10 text-[11px] font-mono text-[#77716e]">
              WARRANTY: LIFETIME TITANIUM
            </div>
          </div>
        </div>

        {/* Feature Split Showcase */}
        <div className="bg-[#171412] text-[#f6f4f0] rounded-3xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff4829] tracking-[0.2em] uppercase mb-4">
              <Award className="w-4 h-4" />
              <span>Diagnostic Excellence</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black uppercase font-['Inter',sans-serif] leading-tight">
              The 8-Point Optometric Bespoke Protocol
            </h3>
            <p className="text-sm text-[#f6f4f0]/70 mt-4 leading-relaxed">
              Every consultation at Optica is conducted by accredited Master Opticians using medical-grade ophthalmic equipment. We analyze not just your diopter power, but how your eyes track across typography, horizons, and screens.
            </p>

            <ul className="mt-8 space-y-3.5">
              {[
                'Individual Pupillary Distance (PD) calibrated to 0.1mm accuracy',
                'Pantoscopic tilt alignment to eliminate peripheral prismatic distortions',
                'Back-vertex distance compensation for ultra-high prescription comfort',
                'Custom nose-bridge contour matching using surgical grade silicone pads'
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-[#f6f4f0]/90">
                  <CheckCircle2 className="w-4 h-4 text-[#ff4829] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#241f1b] border border-[#f6f4f0]/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=80"
                alt="Optical Craftsmanship and Eyewear Precision"
                className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#ff4829] text-[#f6f4f0] p-6 rounded-2xl shadow-xl hidden sm:block">
              <p className="text-3xl font-black font-['Inter',sans-serif]">40+</p>
              <p className="text-xs uppercase tracking-widest font-semibold mt-1">Years of Heritage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CraftStory
