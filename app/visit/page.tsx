'use client'
import { useState } from 'react'
import { supabase, TOUR_PRICE } from '../../lib/supabase'

export default function Visit() {
  const [form, setForm] = useState({ name: '', phone: '', tour_date: '', people: 1 })
  const [msg, setMsg] = useState('')
  const total = form.people * TOUR_PRICE

  async function book(e: any) {
    e.preventDefault()
    setMsg('Booking...')
    const { error } = await supabase.from('tour_bookings').insert({
      name: form.name, phone: form.phone, tour_date: form.tour_date,
      people: form.people, total_amount: total, status: 'pending'
    })
    if (error) setMsg('Error: ' + error.message)
    else { setMsg(`✅ Booked! Total ₦${total.toLocaleString()}. We go call you.`); setForm({ name: '', phone: '', tour_date: '', people: 1 }) }
  }

  return (
    <div className="pt-4">
      <h1 className="text-3xl font-black">Book a Tour</h1>
      <p className="text-gray-600 text-sm">Olumo Rock + See Adire Made in Kemta. <b>₦7,000 per person.</b></p>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold">What you go see:</h3>
        <p className="text-white/80 text-sm mt-1">1. Climb Olumo Rock<br/>2. Watch Adire tie &amp; dye for Kemta<br/>3. Shop direct from makers<br/>4. Take photos + small gift</p>
      </div>

      <form onSubmit={book} className="bg-white rounded-2xl p-4 shadow mt-4 space-y-2">
        <input required placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <input required placeholder="Phone / WhatsApp" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">Tour Date</label>
        <input required type="date" value={form.tour_date} onChange={e => setForm({ ...form, tour_date: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">How many people?</label>
        <input required type="number" min={1} value={form.people} onChange={e => setForm({ ...form, people: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3" />
        <div className="bg-[#FFF8ED] rounded-xl p-3 flex justify-between font-bold"><span>Total:</span><span>₦{total.toLocaleString()}</span></div>
        <button className="bg-[#C9A227] text-black w-full py-3 rounded-full font-bold">Book My Spot — ₦{total.toLocaleString()}</button>
        {msg && <p className="text-sm text-center">{msg}</p>}
      </form>
    </div>
  )
}
