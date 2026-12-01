import React, { useState } from 'react'
import { Camera, X, RotateCcw, Check, Sparkles, ChevronRight, Sliders } from 'lucide-react'
import { type EyewearProduct, EYEWEAR_COLLECTION } from '@/data/optica-data'

interface VirtualTryOnModalProps {
  product: EyewearProduct | null
  isOpen: boolean
  onClose: () => void
  onBookExam: () => void
}

const MODELS = [
  { id: 'm1', name: 'Milan Studio', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', eyeY: '42%' },
  { id: 'm2', name: 'Tokyo Studio', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80', eyeY: '41%' },
  { id: 'm3', name: 'London Studio', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80', eyeY: '43%' }
]

export const VirtualTryOnModal: React.FC<VirtualTryOnModalProps> = ({
  product,
  isOpen,
  onClose,
  onBookExam
}) => {
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct>(
    product || EYEWEAR_COLLECTION[0]
  )
  const [selectedModel, setSelectedModel] = useState(MODELS[0])
  const [frameScale, setFrameScale] = useState(1)
  const [verticalOffset, setVerticalOffset] = useState(0)
  const [activeFinishIdx, setActiveFinishIdx] = useState(0)

  if (!isOpen) return null

  const activeFinish = selectedProduct.colors[activeFinishIdx] || selectedProduct.colors[0]

  return (
    <div className="fixed inset-0 z-50 bg-[#171412]/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#f6f4f0] text-[#171412] rounded-3xl max-w-4xl w-full p-6 sm:p-10 shadow-2xl relative border border-[#171412]/20 max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#171412]/10 text-[#171412] flex items-center justify-center hover:bg-[#ff4829] hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Virtual Try-On Canvas (7 cols) */}
          <div className="lg:col-span-7 bg-[#171412] rounded-2xl overflow-hidden relative aspect-[3/4] flex items-center justify-center shadow-inner">
            {/* Background Model Face */}
            <img
              src={selectedModel.image}
              alt={selectedModel.name}
              className="w-full h-full object-cover filter contrast-[1.05]"
            />

            {/* Overlay Simulated Eyewear positioned over eye region */}
            <div
              className="absolute left-1/2 pointer-events-none transition-transform duration-300 drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]"
              style={{
                top: selectedModel.eyeY,
                transform: `translate(-50%, calc(-50% + ${verticalOffset}px)) scale(${frameScale})`,
                width: '72%'
              }}
            >
              <svg viewBox="0 0 540 200" className="w-full">
                <defs>
                  <linearGradient id="tryonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={activeFinish.hex} />
                    <stop offset="100%" stopColor="#171412" />
                  </linearGradient>
                </defs>

                {/* Left Lens */}
                <polygon
                  points="70,50 140,30 210,55 210,155 140,180 70,155"
                  fill="rgba(246, 244, 240, 0.35)"
                  stroke="url(#tryonGrad)"
                  strokeWidth="11"
                  strokeLinejoin="round"
                />
                {/* Right Lens */}
                <polygon
                  points="330,55 400,30 470,50 470,155 400,180 330,155"
                  fill="rgba(246, 244, 240, 0.35)"
                  stroke="url(#tryonGrad)"
                  strokeWidth="11"
                  strokeLinejoin="round"
                />
                {/* Glare Reflex */}
                <path d="M85 60 L135 45 L115 150 L80 135 Z" fill="#ffffff" opacity="0.4" />
                <path d="M345 60 L395 45 L375 150 L340 135 Z" fill="#ffffff" opacity="0.4" />
                {/* Bridge */}
                <path
                  d="M208 95 C240 82, 300 82, 332 95"
                  fill="none"
                  stroke="url(#tryonGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Temples */}
                <path d="M66 90 L20 105" fill="none" stroke="url(#tryonGrad)" strokeWidth="8" strokeLinecap="round" />
                <path d="M474 90 L520 105" fill="none" stroke="url(#tryonGrad)" strokeWidth="8" strokeLinecap="round" />
              </svg>
            </div>

            {/* Watermark / Badge */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-white/90">
              OPTICA BIOMETRIC SIMULATION 1.0
            </div>

            {/* Model Selector Bar */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md p-2 rounded-xl flex items-center justify-between text-xs text-white">
              <span className="font-mono text-[11px] opacity-75">Preset Face:</span>
              <div className="flex gap-1.5">
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(m)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      selectedModel.id === m.id
                        ? 'bg-[#ff4829] text-white'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {m.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Controls & Product Specs (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#ff4829] tracking-widest uppercase">
                Currently Viewing
              </span>
              <h3 className="text-2xl font-black uppercase font-['Inter',sans-serif] mt-0.5">
                {selectedProduct.name}
              </h3>
              <p className="text-sm font-bold text-[#171412] mt-1">
                ${selectedProduct.price} · {selectedProduct.material}
              </p>
            </div>

            {/* Silhouette Switcher */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#77716e] block mb-2">
                Switch Eyewear Silhouette
              </label>
              <div className="grid grid-cols-2 gap-2">
                {EYEWEAR_COLLECTION.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item)
                      setActiveFinishIdx(0)
                    }}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                      selectedProduct.id === item.id
                        ? 'bg-[#171412] text-white border-[#171412]'
                        : 'bg-white border-[#171412]/15 hover:border-[#171412]'
                    }`}
                  >
                    <p className="font-bold uppercase truncate">{item.name}</p>
                    <p className="text-[10px] opacity-70">${item.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Finish */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#77716e] block mb-2">
                Frame Finish: <span className="text-[#171412] font-bold">{activeFinish.name}</span>
              </label>
              <div className="flex gap-2">
                {selectedProduct.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setActiveFinishIdx(idx)}
                    className={`w-7 h-7 rounded-full border transition-all ${
                      activeFinishIdx === idx ? 'scale-125 border-[#171412] ring-2 ring-[#ff4829]' : 'border-black/30'
                    } ${c.bgClass}`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Micro-Adjustment Sliders */}
            <div className="space-y-3 pt-2 border-t border-[#171412]/10 text-xs">
              <div>
                <div className="flex justify-between text-[#77716e] mb-1">
                  <span>Frame Scale / Bridge Width:</span>
                  <span className="font-mono">{(frameScale * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0.8"
                  max="1.25"
                  step="0.02"
                  value={frameScale}
                  onChange={(e) => setFrameScale(parseFloat(e.target.value))}
                  className="w-full accent-[#ff4829]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#77716e] mb-1">
                  <span>Bridge Vertical Alignment:</span>
                  <span className="font-mono">{verticalOffset}px</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  step="1"
                  value={verticalOffset}
                  onChange={(e) => setVerticalOffset(parseInt(e.target.value))}
                  className="w-full accent-[#ff4829]"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#171412]/10 space-y-2.5">
              <button
                onClick={() => {
                  onBookExam()
                  onClose()
                }}
                className="w-full py-3.5 rounded-full bg-[#ff4829] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#171412] transition-colors flex items-center justify-center gap-2"
              >
                <span>Book Fitting For This Pair</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-full border border-[#171412]/30 text-xs font-semibold uppercase hover:bg-white transition-colors"
              >
                Continue Browsing Catalog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VirtualTryOnModal
