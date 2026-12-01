import React, { useState } from 'react'
import { Eye, Sparkles, SlidersHorizontal, ArrowUpRight, Check, ShoppingBag, ShieldCheck } from 'lucide-react'
import { EYEWEAR_COLLECTION, type EyewearProduct } from '@/data/optica-data'

interface EyewearShowcaseProps {
  onTryOn: (product: EyewearProduct) => void
  onBookExam: () => void
}

export const EyewearShowcase: React.FC<EyewearShowcaseProps> = ({ onTryOn, onBookExam }) => {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct | null>(null)
  const [activeColorIdx, setActiveColorIdx] = useState<Record<string, number>>({})
  const [cartNotification, setCartNotification] = useState<string | null>(null)

  const filteredProducts = EYEWEAR_COLLECTION.filter((p) => {
    if (activeTab === 'all') return true
    return p.collection === activeTab
  })

  const handleColorSelect = (productId: string, idx: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setActiveColorIdx((prev) => ({ ...prev, [productId]: idx }))
  }

  const handleAddToCart = (product: EyewearProduct) => {
    setCartNotification(`Added "${product.name}" to your Atelier Consultation Bag`)
    setTimeout(() => setCartNotification(null), 3500)
  }

  return (
    <section id="collections" className="py-24 bg-[#efe9df] text-[#171412] relative">
      {/* Toast Notification */}
      {cartNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#171412] text-[#f6f4f0] px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-3 border border-[#ff4829]/40 text-sm animate-bounce">
          <Check className="w-4 h-4 text-[#ff4829]" />
          <span>{cartNotification}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#171412]/15 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff4829]" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#77716e]">
                Current Atelier Catalog 2025
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase font-['Inter',sans-serif] tracking-tight">
              Featured Silhouettes
            </h2>
          </div>
          <p className="max-w-md text-[#77716e] text-sm leading-relaxed">
            Every pair is individually milled, balanced with ergonomic counterweights, and inspected through laser interferometry.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Silhouettes' },
              { id: 'titanium', label: 'Japanese Titanium' },
              { id: 'acetate', label: 'Mazzucchelli Acetate' },
              { id: 'optical', label: 'Prescription Optical' },
              { id: 'sunglasses', label: 'Polarized Sun' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#171412] text-[#f6f4f0] shadow-md'
                    : 'bg-[#f6f4f0]/80 text-[#171412] hover:bg-[#f6f4f0] border border-[#171412]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 text-xs text-[#77716e]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Showing {filteredProducts.length} Crafted Editions</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentColorIndex = activeColorIdx[product.id] ?? 0
            const currentColor = product.colors[currentColorIndex]

            return (
              <div
                key={product.id}
                className="group relative bg-[#f6f4f0] rounded-2xl overflow-hidden border border-[#171412]/10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col"
              >
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-[#171412] text-[#f6f4f0] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}

                {/* Try-on Quick Action */}
                <button
                  onClick={() => onTryOn(product)}
                  className="absolute top-4 right-4 z-10 bg-[#f6f4f0]/90 backdrop-blur-md p-2.5 rounded-full text-[#171412] hover:bg-[#ff4829] hover:text-[#f6f4f0] transition-colors shadow-sm"
                  title="Virtual Try-On"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {/* Product Image Frame */}
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#efe9df] to-[#f6f4f0] p-6 flex items-center justify-center cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#ff4829]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Product Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Color Swatches */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        {product.colors.map((c, idx) => (
                          <button
                            key={c.name}
                            onClick={(e) => handleColorSelect(product.id, idx, e)}
                            className={`w-4 h-4 rounded-full border transition-all ${
                              currentColorIndex === idx
                                ? 'scale-125 border-[#171412] ring-2 ring-[#ff4829]'
                                : 'border-black/20 hover:scale-110'
                            } ${c.bgClass}`}
                            title={c.name}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[#77716e] uppercase">
                        {currentColor.name}
                      </span>
                    </div>

                    <h3 className="font-['Inter',sans-serif] text-xl font-bold uppercase tracking-tight text-[#171412]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#ff4829] font-medium tracking-wider uppercase mt-0.5">
                      {product.tagline}
                    </p>
                    <p className="text-xs text-[#77716e] mt-2.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Specs & Pricing */}
                  <div className="mt-6 pt-4 border-t border-[#171412]/10 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono text-[#77716e]">
                        {product.weight} · {product.dimensions}
                      </p>
                      <p className="text-lg font-bold font-['Inter',sans-serif] text-[#171412]">
                        ${product.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="px-3.5 py-2 rounded-full border border-[#171412]/30 text-xs font-semibold uppercase hover:bg-[#171412] hover:text-[#f6f4f0] transition-colors"
                      >
                        Specs
                      </button>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="p-2 rounded-full bg-[#ff4829] text-[#f6f4f0] hover:bg-[#171412] transition-colors shadow-sm"
                        title="Add to Atelier Bag"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#171412] text-[#f6f4f0] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 text-[#ff4829] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Bespoke Custom Prescription</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase font-['Inter',sans-serif]">
              Need a personalized frame fitting or lens prescription?
            </h3>
            <p className="text-sm text-[#f6f4f0]/70 max-w-xl mt-2 leading-relaxed">
              Book a complimentary Wavefront 3D corneal topography diagnostic at any of our boutiques in Milan, Tokyo, New York, or London.
            </p>
          </div>
          <button
            onClick={onBookExam}
            className="shrink-0 px-8 py-4 rounded-full bg-[#ff4829] text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#f6f4f0] hover:text-[#171412] transition-all flex items-center gap-3"
          >
            <span>Book Private Appointment</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-[#171412]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#f6f4f0] rounded-3xl max-w-3xl w-full p-8 md:p-10 shadow-2xl relative border border-[#171412]/20 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#171412]/10 text-[#171412] flex items-center justify-center hover:bg-[#ff4829] hover:text-white transition-colors"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden bg-[#efe9df] p-4 flex items-center justify-center aspect-square">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              <div>
                <span className="text-xs font-semibold text-[#ff4829] tracking-widest uppercase">
                  {selectedProduct.collection} Collection
                </span>
                <h3 className="text-3xl font-black uppercase font-['Inter',sans-serif] mt-1">
                  {selectedProduct.name}
                </h3>
                <p className="text-xl font-bold text-[#171412] mt-2">
                  ${selectedProduct.price}
                </p>
                <p className="text-sm text-[#77716e] mt-4 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 space-y-2.5 text-xs font-mono border-t border-b border-[#171412]/10 py-4">
                  <div className="flex justify-between">
                    <span className="text-[#77716e]">Material:</span>
                    <span className="font-semibold">{selectedProduct.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#77716e]">Chassis Weight:</span>
                    <span className="font-semibold">{selectedProduct.weight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#77716e]">Frame Fit:</span>
                    <span className="font-semibold">{selectedProduct.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#77716e]">Hinges:</span>
                    <span className="font-semibold">Screwless Monoblock Friction Hinge</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      onTryOn(selectedProduct)
                      setSelectedProduct(null)
                    }}
                    className="flex-1 px-5 py-3 rounded-full bg-[#171412] text-[#f6f4f0] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#ff4829] transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Virtual Try-On</span>
                  </button>
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct)
                      setSelectedProduct(null)
                    }}
                    className="flex-1 px-5 py-3 rounded-full border border-[#171412] text-[#171412] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#ff4829] hover:border-[#ff4829] hover:text-white transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Reserve in Atelier</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default EyewearShowcase
