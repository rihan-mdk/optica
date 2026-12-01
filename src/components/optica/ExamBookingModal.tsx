import React, { useState } from 'react'
import { Calendar, Clock, MapPin, User, CheckCircle, Sparkles, X, Shield } from 'lucide-react'

interface ExamBookingModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ExamBookingModal: React.FC<ExamBookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1)
  const [city, setCity] = useState<string>('Milan')
  const [service, setService] = useState<string>('Wavefront Comprehensive Eye Exam (60 Min)')
  const [date, setDate] = useState<string>('2025-04-15')
  const [time, setTime] = useState<string>('11:00 AM')
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [confirmed, setConfirmed] = useState<boolean>(false)

  if (!isOpen) return null

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault()
    setConfirmed(true)
  }

  const resetAndClose = () => {
    setConfirmed(false)
    setStep(1)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#171412]/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#f6f4f0] text-[#171412] rounded-3xl max-w-2xl w-full p-8 sm:p-10 shadow-2xl relative border border-[#171412]/20 max-h-[92vh] overflow-y-auto">
        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#171412]/10 text-[#171412] flex items-center justify-center hover:bg-[#ff4829] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmed ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff4829]" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#77716e]">
                Bespoke Optometric Suite
              </p>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase font-['Inter',sans-serif]">
              Book Private Consultation
            </h3>
            <p className="text-xs text-[#77716e] mt-1 leading-relaxed">
              Experience medical wavefront diagnostic eye testing and bespoke frame contour fitting.
            </p>

            <form onSubmit={handleConfirm} className="mt-8 space-y-6">
              {/* Boutique Selection */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#171412] block mb-2">
                  1. Select Flagship Atelier
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Milan', 'Tokyo', 'New York', 'London'].map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCity(c)}
                      className={`p-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                        city === c
                          ? 'bg-[#171412] text-[#f6f4f0] border-[#171412]'
                          : 'bg-white border-[#171412]/15 hover:border-[#171412]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#171412] block mb-2">
                  2. Select Consultation Type
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-white border border-[#171412]/20 rounded-xl p-3.5 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                >
                  <option>Wavefront Comprehensive Eye Exam (60 Min) — Complimentary with Frame Order</option>
                  <option>Bespoke Facial Topology & Frame Styling (45 Min)</option>
                  <option>Zeiss Lens Prescription Upgrade & Restoration (30 Min)</option>
                  <option>VIP Private After-Hours Styling Salon (90 Min)</option>
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#171412] block mb-2">
                    3. Select Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full bg-white border border-[#171412]/20 rounded-xl p-3 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#171412] block mb-2">
                    4. Select Time Window
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-white border border-[#171412]/20 rounded-xl p-3 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                  >
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>03:30 PM</option>
                    <option>05:00 PM</option>
                    <option>06:30 PM</option>
                  </select>
                </div>
              </div>

              {/* Client Information */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#171412] block">
                  5. Client Details
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="bg-white border border-[#171412]/20 rounded-xl p-3 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white border border-[#171412]/20 rounded-xl p-3 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="bg-white border border-[#171412]/20 rounded-xl p-3 text-xs font-medium text-[#171412] focus:outline-none focus:ring-2 focus:ring-[#ff4829]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-[#171412]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#77716e]">
                  <Shield className="w-4 h-4 text-[#ff4829]" />
                  <span>Complimentary booking with zero cancellation fees.</span>
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#ff4829] text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#171412] transition-colors shadow-lg"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Ticket Card */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black uppercase font-['Inter',sans-serif]">
              Appointment Confirmed
            </h3>
            <p className="text-xs text-[#77716e] mt-1">
              Your consultation pass has been transmitted to your email.
            </p>

            {/* Atelier Ticket */}
            <div className="mt-8 bg-white border border-[#171412]/15 rounded-2xl p-6 text-left shadow-md relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ff4829]" />
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#77716e]">Boutique</span>
                  <p className="text-lg font-bold font-['Inter',sans-serif] uppercase">Optica {city} Atelier</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-[#77716e]">Booking Ref</span>
                  <p className="text-xs font-mono font-bold text-[#ff4829]">OPT-2025-{(Math.random() * 9000 + 1000).toFixed(0)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono border-t border-b border-[#171412]/10 py-4 my-2">
                <div>
                  <span className="text-[#77716e] block">Guest:</span>
                  <span className="font-semibold">{name || 'Honored Guest'}</span>
                </div>
                <div>
                  <span className="text-[#77716e] block">Date:</span>
                  <span className="font-semibold">{date}</span>
                </div>
                <div>
                  <span className="text-[#77716e] block">Time Slot:</span>
                  <span className="font-semibold">{time}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-[#77716e]">
                <span>Service: {service.split('(')[0]}</span>
                <span className="text-[#ff4829] font-bold">Suite Prepared</span>
              </div>
            </div>

            <button
              onClick={resetAndClose}
              className="mt-8 px-8 py-3.5 rounded-full bg-[#171412] text-[#f6f4f0] text-xs font-bold uppercase tracking-widest hover:bg-[#ff4829] transition-colors"
            >
              Done & Return to Store
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExamBookingModal
