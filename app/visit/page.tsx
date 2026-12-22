'use client'
import { useEffect, useState } from 'react'
import { supabase, TOUR_PRICE } from '../lib/supabase'

const HERO_SLIDES = ['/hero/hero5.jpg', '/hero/hero6.jpg']

export default function Visit() {
  const [form, setForm] = useState({ name: '', phone: '', tour_date: '', people: 1 })
  const [msg, setMsg] = useState('')
  const [booking, setBooking] = useState(false)
  const [slide, setSlide] = useState(0)
  const total = form.people * TOUR_PRICE

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  async function book(e: any) {
    e.preventDefault()
    setBooking(true)
    setMsg('Booking your spot...')
    const { error } = await supabase.from('tour_bookings').insert({
      name: form.name, phone: form.phone, tour_date: form.tour_date,
      people: form.people, total_amount: total, status: 'pending'
    })
    setBooking(false)
    if (error) setMsg('Error: ' + error.message)
    else {
      setMsg(`Booking successful! Total is ₦${total.toLocaleString()}. We will call you on WhatsApp to confirm your tour.`)
      setForm({ name: '', phone: '', tour_date: '', people: 1 })
    }
  }

  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HERO 5 AND HERO 6 SLIDESHOW BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {HERO_SLIDES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>

      <div className="relative">
        {/* HEADER */}
        <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white relative overflow-hidden">
          <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">OLUMO ROCK + KEMTA • ABEOKUTA</span>
          <h1 className="text-[32px] font-black leading-none mt-3">Book A Tour</h1>
          <p className="text-white/80 text-sm mt-2 max-w-[300px]">Climb Olumo Rock and see real Adire being made in Kemta, with your own eyes.</p>
          <div className="flex gap-2 mt-3 text-[11px] font-bold">
            <span className="bg-white/15 px-3 py-1.5 rounded-full">₦{TOUR_PRICE.toLocaleString()} Per Person</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Small Gift Included</span>
          </div>
          <div className="flex gap-1.5 mt-4">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-[#C9A227]' : 'w-1.5 bg-white/40'}`} />
            ))}
          </div>
        </div>

        {/* WHAT YOU WILL SEE */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-lg">
          <h3 className="font-black text-[16px]">What You Will Experience</h3>
          <div className="space-y-3 mt-3">
            <div className="flex gap-3">
              <span className="text-[20px]">⛰️</span>
              <div><p className="font-bold text-[14px]">1. Climb Olumo Rock</p><p className="text-[13px] text-gray-600">See the full view of Abeokuta from the top. Our guide will go with you.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="text-[20px]">🎨</span>
              <div><p className="font-bold text-[14px]">2. Watch Adire Being Made</p><p className="text-[13px] text-gray-600">Visit Kemta market and watch real makers tie, dye, and paint Adire by hand.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="text-[20px]">🛍️</span>
              <div><p className="font-bold text-[14px]">3. Shop Direct From Makers</p><p className="text-[13px] text-gray-600">Buy original Adire at maker price, with no middleman and no fake.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="text-[20px]">📸</span>
              <div><p className="font-bold text-[14px]">4. Photos And Small Gift</p><p className="text-[13px] text-gray-600">Take beautiful photos and go home with a small Adire gift from us.</p></div>
            </div>
          </div>
        </div>

        {/* TOUR DETAILS */}
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div className="bg-white rounded-2xl p-3 shadow">
            <p className="text-[20px]">⏰</p>
            <p className="font-bold text-[13px] mt-1">2 - 3 Hours</p>
            <p className="text-[11px] text-gray-500">Full Tour</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow">
            <p className="text-[20px]">👥</p>
            <p className="font-bold text-[13px] mt-1">1 - 20 People</p>
            <p className="text-[11px] text-gray-500">Groups Welcome</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow">
            <p className="text-[20px]">📍</p>
            <p className="font-bold text-[13px] mt-1">Kemta, Abeokuta</p>
            <p className="text-[11px] text-gray-500">Meeting Point</p>
          </div>
        </div>

        {/* BOOKING FORM */}
        <form onSubmit={book} className="bg-white rounded-2xl p-4 shadow-lg mt-4 space-y-3">
          <h3 className="font-black text-[16px]">Book Your Spot</h3>

          <div>
            <label className="text-xs font-bold text-gray-700">Your Full Name *</label>
            <input required placeholder="Example: Adaeze Okafor" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Phone / WhatsApp Number *</label>
            <input required placeholder="Example: 0803 123 4567" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
            <p className="text-[11px] text-gray-500 mt-1">We will confirm your booking on this number.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-700">Tour Date *</label>
              <input required type="date" value={form.tour_date} onChange={e => setForm({ ...form, tour_date: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700">Number of People *</label>
              <input required type="number" min={1} max={50} value={form.people} onChange={e => setForm({ ...form, people: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3 mt-1" />
            </div>
          </div>

          <div className="bg-[#FFF8ED] rounded-xl p-4">
            <div className="flex justify-between text-[14px]"><span>{form.people} person{form.people > 1 ? 's' : ''} x ₦{TOUR_PRICE.toLocaleString()}</span><span className="font-bold">₦{total.toLocaleString()}</span></div>
            <div className="flex justify-between font-black text-[16px] mt-1 pt-2 border-t border-[#C9A227]/30"><span>Total To Pay:</span><span>₦{total.toLocaleString()}</span></div>
            <p className="text-[11px] text-gray-500 mt-1">You will pay after we confirm your booking on WhatsApp.</p>
          </div>

          <button disabled={booking} className="bg-[#C9A227] text-black w-full py-3.5 rounded-full font-bold disabled:opacity-50">
            {booking ? 'Booking...' : `Book My Spot - ₦${total.toLocaleString()}`}
          </button>

          {msg && <p className="text-sm text-center font-bold bg-green-50 text-green-700 rounded-xl p-3">{msg}</p>}
        </form>

        {/* HELP BOX */}
        <div className="bg-[#0F1B4D] rounded-2xl p-5 mt-4 text-center text-white">
          <h3 className="font-black text-lg">Coming With A Group Or School?</h3>
          <p className="text-sm text-white/80 mt-1">For groups of 10 or more, message us for a special group price.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, I want to book a group tour" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
