import React, { useState } from 'react'
import { Sparkles, Check, RotateCw, Sliders, Shield, Zap, ArrowRight } from 'lucide-react'

interface CustomizerOption {
  id: string
  name: string
  material: string
  basePrice: number
  weightGrams: number
  shape: 'hexagon' | 'round' | 'aviator' | 'square' | 'rimless'
}

const SILHOUETTES: CustomizerOption[] = [
  { id: 'hex', name: 'The Octagon 01', material: 'Beta-Titanium', basePrice: 480, weightGrams: 13.8, shape: 'hexagon' },
  { id: 'round', name: 'The Panto Round', material: 'Acetate & Titanium', basePrice: 440, weightGrams: 16.5, shape: 'round' },
  { id: 'aviator', name: 'The Navigator Double-Bridge', material: 'Sabae Monoblock', basePrice: 520, weightGrams: 19.2, shape: 'aviator' },
  { id: 'square', name: 'The Sculpted Square', material: '8mm Italian Acetate', basePrice: 490, weightGrams: 23.4, shape: 'square' },
  { id: 'rimless', name: 'The Minimalist Rimless', material: 'Tension Titanium', basePrice: 560, weightGrams: 9.8, shape: 'rimless' }
]

const FINISHES = [
  { id: 'charcoal', name: 'Brushed Charcoal Titanium', hex: '#262626', stroke: '#2e2a27', accent: '#78716c' },
  { id: 'gold', name: '18k Champagne Pale Gold', hex: '#d4af37', stroke: '#c59d2a', accent: '#eab308' },
  { id: 'silver', name: 'Raw Aerospace Silver', hex: '#d1d5db', stroke: '#9ca3af', accent: '#e5e7eb' },
  { id: 'tortoise', name: 'Mazzucchelli Deep Tortoise', hex: '#78350f', stroke: '#52250a', accent: '#b45309' },
  { id: 'matte-black', name: 'PVD Vapor Matte Obsidian', hex: '#111111', stroke: '#171412', accent: '#ff4829' }
]

const LENS_OPTIONS = [
  { id: 'clear', name: 'Zeiss DuraVision Clear', price: 90, desc: '9-layer anti-reflective interior & UV400 filtration', tintColor: 'rgba(255, 255, 255, 0.45)', glare: '#ffffff' },
  { id: 'blue', name: 'Zeiss BlueProtect Pro', price: 140, desc: 'Harmful 420nm blue-light filtration with neutral color fidelity', tintColor: 'rgba(82, 151, 171, 0.25)', glare: '#a5f3fc' },
  { id: 'photochromic', name: 'Adaptive Photochromic Sun', price: 180, desc: 'Self-adjusts from crystal clear indoor to graphite outdoors', tintColor: 'rgba(115, 115, 115, 0.45)', glare: '#cbd5e1' },
  { id: 'polarized', name: 'Polarized Mineral Green', price: 160, desc: 'High-contrast anti-glare filtration for driving and maritime light', tintColor: 'rgba(20, 83, 45, 0.65)', glare: '#86efac' }
]

export const VirtualCustomizer: React.FC<{ onBookExam: () => void }> = ({ onBookExam }) => {
  const [selectedSilhouette, setSelectedSilhouette] = useState<CustomizerOption>(SILHOUETTES[0])
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0])
  const [selectedLens, setSelectedLens] = useState(LENS_OPTIONS[0])
  const [rotationAngle, setRotationAngle] = useState(0)
  const [savedOrder, setSavedOrder] = useState(false)

  const totalPrice = selectedSilhouette.basePrice + selectedLens.price
  const totalWeight = selectedSilhouette.weightGrams + (selectedLens.id === 'polarized' ? 4.2 : 2.5)

  const handleRotate = () => {
    setRotationAngle((prev) => (prev + 90) % 360)
  }

  const handleOrder = () => {
    setSavedOrder(true)
    setTimeout(() => setSavedOrder(false), 4000)
  }

  return (
    <section id="customizer" className="py-24 bg-[#171412] text-[#f6f4f0] relative overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#ff4829]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f6f4f0]/10 text-[#ff4829] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Bespoke Atelier</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase font-['Inter',sans-serif] tracking-tight">
            Configure Your Eyewear
          </h2>
          <p className="text-sm text-[#f6f4f0]/70 mt-3 leading-relaxed">
            Customize frame anatomy, Japanese metal finishes, and wavefront lens coatings with real-time biometric specs.
          </p>
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Interactive Visual Canvas (7 cols) */}
          <div className="lg:col-span-7 bg-[#231e1c] rounded-3xl p-8 sm:p-12 border border-[#f6f4f0]/10 flex flex-col items-center justify-between min-h-[460px] relative shadow-2xl">
            {/* Top Toolbar */}
            <div className="w-full flex items-center justify-between text-xs font-mono text-[#f6f4f0]/60">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff4829] animate-pulse" />
                <span>RENDER MODE: LIVE SVG SPEC</span>
              </span>
              <button
                onClick={handleRotate}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f6f4f0]/10 hover:bg-[#ff4829] text-white transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Perspective ({rotationAngle}°)</span>
              </button>
            </div>

            {/* Dynamic Eyewear SVG Generator */}
            <div
              className="my-auto py-8 transition-transform duration-700 w-full flex items-center justify-center"
              style={{ transform: `rotate(${rotationAngle}deg)` }}
            >
              <svg viewBox="0 0 540 240" className="w-full max-w-md drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]">
                <defs>
                  <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color={selectedFinish.hex} />
                    <stop offset="50%" stop-color={selectedFinish.stroke} />
                    <stop offset="100%" stop-color={selectedFinish.accent} />
                  </linearGradient>
                </defs>

                {/* Left Lens */}
                {selectedSilhouette.shape === 'hexagon' && (
                  <polygon
                    points="70,60 140,40 210,65 210,165 140,190 70,165"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                    strokeLinejoin="round"
                  />
                )}
                {selectedSilhouette.shape === 'round' && (
                  <circle
                    cx="140"
                    cy="115"
                    r="68"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                  />
                )}
                {selectedSilhouette.shape === 'aviator' && (
                  <path
                    d="M70,60 C70,60 140,45 205,65 C215,110 205,175 140,185 C80,185 65,120 70,60 Z"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                    strokeLinejoin="round"
                  />
                )}
                {selectedSilhouette.shape === 'square' && (
                  <rect
                    x="65"
                    y="50"
                    width="145"
                    height="130"
                    rx="14"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="14"
                  />
                )}
                {selectedSilhouette.shape === 'rimless' && (
                  <ellipse
                    cx="140"
                    cy="115"
                    rx="70"
                    ry="60"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="3"
                    strokeDasharray="4 2"
                  />
                )}

                {/* Right Lens */}
                {selectedSilhouette.shape === 'hexagon' && (
                  <polygon
                    points="330,65 400,40 470,60 470,165 400,190 330,165"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                    strokeLinejoin="round"
                  />
                )}
                {selectedSilhouette.shape === 'round' && (
                  <circle
                    cx="400"
                    cy="115"
                    r="68"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                  />
                )}
                {selectedSilhouette.shape === 'aviator' && (
                  <path
                    d="M335,65 C400,45 470,60 470,60 C475,120 460,185 400,185 C335,175 325,110 335,65 Z"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="10"
                    strokeLinejoin="round"
                  />
                )}
                {selectedSilhouette.shape === 'square' && (
                  <rect
                    x="330"
                    y="50"
                    width="145"
                    height="130"
                    rx="14"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="14"
                  />
                )}
                {selectedSilhouette.shape === 'rimless' && (
                  <ellipse
                    cx="400"
                    cy="115"
                    rx="70"
                    ry="60"
                    fill={selectedLens.tintColor}
                    stroke="url(#frameGrad)"
                    strokeWidth="3"
                    strokeDasharray="4 2"
                  />
                )}

                {/* Lens Light Glare Reflections */}
                <path
                  d="M90 70 L140 55 L120 160 L85 145 Z"
                  fill={selectedLens.glare}
                  opacity="0.3"
                />
                <path
                  d="M350 70 L400 55 L380 160 L345 145 Z"
                  fill={selectedLens.glare}
                  opacity="0.3"
                />

                {/* Central Bridge */}
                <path
                  d="M208 105 C240 92, 300 92, 332 105"
                  fill="none"
                  stroke="url(#frameGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Aviator Double-Bridge Brow Accent */}
                {selectedSilhouette.shape === 'aviator' && (
                  <path
                    d="M200 68 L340 68"
                    fill="none"
                    stroke="url(#frameGrad)"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                )}

                {/* Left & Right Temple Arm Hinges */}
                <path
                  d="M66 100 L20 115"
                  fill="none"
                  stroke="url(#frameGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M474 100 L520 115"
                  fill="none"
                  stroke="url(#frameGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Bottom Live Metrics */}
            <div className="w-full grid grid-cols-3 gap-4 pt-6 border-t border-[#f6f4f0]/10 text-center font-mono text-xs">
              <div>
                <p className="text-[#f6f4f0]/50 uppercase text-[10px]">Total Chassis</p>
                <p className="text-[#ff4829] font-bold text-sm">{totalWeight.toFixed(1)} g</p>
              </div>
              <div>
                <p className="text-[#f6f4f0]/50 uppercase text-[10px]">Refractive Index</p>
                <p className="text-white font-bold text-sm">1.67 High-Index</p>
              </div>
              <div>
                <p className="text-[#f6f4f0]/50 uppercase text-[10px]">Calculated Cost</p>
                <p className="text-white font-bold text-sm">${totalPrice}</p>
              </div>
            </div>
          </div>

          {/* Configurator Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* 1. Silhouette Selector */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-[#ff4829] flex items-center gap-2 mb-3">
                <span>01</span>
                <span>Select Frame Geometry</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SILHOUETTES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSilhouette(s)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedSilhouette.id === s.id
                        ? 'bg-[#f6f4f0] text-[#171412] border-[#ff4829] shadow-lg'
                        : 'bg-[#231e1c] text-[#f6f4f0]/80 border-[#f6f4f0]/10 hover:border-[#f6f4f0]/30'
                    }`}
                  >
                    <div className="font-bold text-xs uppercase">{s.name}</div>
                    <div className="text-[11px] opacity-70 mt-0.5">{s.material} · ${s.basePrice}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Metal / Acetate Finish */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-[#ff4829] flex items-center gap-2 mb-3">
                <span>02</span>
                <span>Material & Surface Finish</span>
              </label>
              <div className="space-y-2">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${
                      selectedFinish.id === f.id
                        ? 'bg-[#f6f4f0] text-[#171412] border-[#ff4829] shadow-md'
                        : 'bg-[#231e1c] text-[#f6f4f0]/80 border-[#f6f4f0]/10 hover:border-[#f6f4f0]/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full border border-black/30" style={{ backgroundColor: f.hex }} />
                      <span className="text-xs font-semibold uppercase">{f.name}</span>
                    </div>
                    {selectedFinish.id === f.id && <Check className="w-4 h-4 text-[#ff4829]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Optical Lens Coating */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-[#ff4829] flex items-center gap-2 mb-3">
                <span>03</span>
                <span>Zeiss Optical Technology</span>
              </label>
              <div className="space-y-2.5">
                {LENS_OPTIONS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setSelectedLens(l)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                      selectedLens.id === l.id
                        ? 'bg-[#f6f4f0] text-[#171412] border-[#ff4829] shadow-md'
                        : 'bg-[#231e1c] text-[#f6f4f0]/80 border-[#f6f4f0]/10 hover:border-[#f6f4f0]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase">{l.name}</span>
                      <span className="text-xs font-mono font-bold text-[#ff4829]">+{l.price}</span>
                    </div>
                    <p className="text-[11px] opacity-75 mt-1 leading-relaxed">{l.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Total and Order Actions */}
            <div className="pt-6 border-t border-[#f6f4f0]/15 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#f6f4f0]/60">COMPLETE BESPOKE TOTAL</span>
                  <p className="text-3xl font-black font-['Inter',sans-serif]">${totalPrice}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-[#f6f4f0]/60">ESTIMATED PRODUCTION</span>
                  <p className="text-xs font-semibold text-[#ff4829]">7 Business Days</p>
                </div>
              </div>

              {savedOrder && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl text-center">
                  Bespoke specification saved! Our Master Optician will prepare this configuration for your appointment.
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleOrder}
                  className="flex-1 py-4 rounded-full bg-[#ff4829] text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#f6f4f0] hover:text-[#171412] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Save Specification</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onBookExam}
                  className="px-6 py-4 rounded-full border border-[#f6f4f0]/30 text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#f6f4f0] hover:text-[#171412] transition-colors"
                >
                  Book Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VirtualCustomizer
