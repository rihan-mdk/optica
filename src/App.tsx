import { useState } from 'react'
import OpticaHero from '@/components/optica/HeroSection'
import EyewearShowcase from '@/components/optica/EyewearShowcase'
import VirtualCustomizer from '@/components/optica/VirtualCustomizer'
import CraftStory from '@/components/optica/CraftStory'
import BoutiqueLocator from '@/components/optica/BoutiqueLocator'
import BrandFooter from '@/components/optica/BrandFooter'
import ExamBookingModal from '@/components/optica/ExamBookingModal'
import VirtualTryOnModal from '@/components/optica/VirtualTryOnModal'
import type { EyewearProduct } from '@/data/optica-data'

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [tryOnProduct, setTryOnProduct] = useState<EyewearProduct | null>(null)
  const [isTryOnOpen, setIsTryOnOpen] = useState(false)

  const handleOpenTryOn = (product: EyewearProduct) => {
    setTryOnProduct(product)
    setIsTryOnOpen(true)
  }

  const handleOpenBooking = () => {
    setIsBookingOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#171412] font-['Figtree',sans-serif] selection:bg-[#ff4829] selection:text-white">
      {/* 1. Hero Section with Elias Editorial Animation */}
      <OpticaHero onBookExamClick={handleOpenBooking} />

      {/* 2. Eyewear Catalog & Showcase */}
      <EyewearShowcase
        onTryOn={handleOpenTryOn}
        onBookExam={handleOpenBooking}
      />

      {/* 3. Interactive Frame & Lens Customizer */}
      <VirtualCustomizer onBookExam={handleOpenBooking} />

      {/* 4. Craft, Metallurgy & 8-Point Protocol */}
      <CraftStory />

      {/* 5. Global Flagship Boutiques */}
      <BoutiqueLocator onBookExam={handleOpenBooking} />

      {/* 6. Footer & Journal */}
      <BrandFooter />

      {/* Modals */}
      <ExamBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <VirtualTryOnModal
        product={tryOnProduct}
        isOpen={isTryOnOpen}
        onClose={() => setIsTryOnOpen(false)}
        onBookExam={handleOpenBooking}
      />
    </div>
  )
}

export default App
