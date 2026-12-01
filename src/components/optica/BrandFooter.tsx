import React, { useState } from 'react'
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react'

export const BrandFooter: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 5000)
    }
  }

  return (
    <footer className="bg-[#171412] text-[#f6f4f0] pt-24 pb-12 border-t border-[#f6f4f0]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Newsletter / Manifesto Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[#f6f4f0]/10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <a
              href="#top"
              className="text-4xl font-black font-['Inter',sans-serif] uppercase tracking-[-0.04em] text-[#ff4829]"
            >
              OPTICA
            </a>
            <p className="text-xs uppercase tracking-[0.2em] text-[#f6f4f0]/60 font-semibold">
              Precision Optics & Haute Lunetterie · Est. 1984
            </p>
            <p className="text-sm text-[#f6f4f0]/70 max-w-md leading-relaxed">
              Engineered with Japanese surgical metallurgy and Italian cellulose tradition. Every frame is built to serve as an enduring architectural artifact for your gaze.
            </p>
          </div>

          <div className="lg:col-span-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#ff4829] mb-3">
              The Perspective Journal
            </h4>
            <p className="text-xs text-[#f6f4f0]/70 mb-4">
              Receive limited release notices, optical care guides, and invitations to private boutique trunk shows.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#231e1c] border border-[#f6f4f0]/20 rounded-full px-5 py-3.5 text-xs text-white placeholder-[#f6f4f0]/40 focus:outline-none focus:border-[#ff4829]"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#ff4829] text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#171412] transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2.5 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>You are now subscribed to Optica Private Editions.</span>
              </p>
            )}
          </div>
        </div>

        {/* Links Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-16 border-b border-[#f6f4f0]/10 text-xs">
          <div>
            <h5 className="font-bold uppercase tracking-wider text-[#ff4829] mb-4">
              Collections
            </h5>
            <ul className="space-y-2.5 text-[#f6f4f0]/70">
              <li><a href="#collections" className="hover:text-white transition-colors">The Titanium Series</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Mazzucchelli 1984</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Architectural Sun</a></li>
              <li><a href="#collections" className="hover:text-white transition-colors">Minimalist Rimless</a></li>
              <li><a href="#customizer" className="hover:text-white transition-colors">Bespoke Configurator</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-wider text-[#ff4829] mb-4">
              Optical Craft
            </h5>
            <ul className="space-y-2.5 text-[#f6f4f0]/70">
              <li><a href="#craft" className="hover:text-white transition-colors">Sabae Metallurgy</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">Cotton Acetate Curing</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">Zeiss Wavefront Tech</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">8-Point Fitting Protocol</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">Lifetime Frame Care</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-wider text-[#ff4829] mb-4">
              Boutiques
            </h5>
            <ul className="space-y-2.5 text-[#f6f4f0]/70">
              <li><a href="#stores" className="hover:text-white transition-colors">Milan — Montenapoleone</a></li>
              <li><a href="#stores" className="hover:text-white transition-colors">Tokyo — Ginza</a></li>
              <li><a href="#stores" className="hover:text-white transition-colors">New York — SoHo</a></li>
              <li><a href="#stores" className="hover:text-white transition-colors">London — Mayfair</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Book Private Diagnostic</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-wider text-[#ff4829] mb-4">
              Atelier Guarantee
            </h5>
            <div className="p-4 rounded-xl bg-[#231e1c] border border-[#f6f4f0]/10 space-y-2">
              <div className="flex items-center gap-2 text-[#ff4829]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-bold uppercase text-[11px]">Lifetime Warranty</span>
              </div>
              <p className="text-[11px] text-[#f6f4f0]/60 leading-relaxed">
                Titanium structural welds and screwless hinges are covered against mechanical fatigue for life.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#f6f4f0]/50 gap-4">
          <p>© {new Date().getFullYear()} OPTICA HAUTE LUNETTERIE S.P.A. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Prescription Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default BrandFooter
