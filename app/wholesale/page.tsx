'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Wholesale() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', type: 'Eleko', quantity: 20, city: '', notes: '' })
  const [msg, setMsg] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    setMsg('Sending...')
    const { error } = await supabase.from('wholesale_requests').insert({
      name: form.name, business: form.business, phone: form.phone,
      type: form.type, quantity: form.quantity, city: form.city,
      notes: form.notes, status: 'pending'
    })
    if (error) setMsg('Error: ' + error.message)
    else { setMsg('Thank you! Your request has been received. We will contact you with our wholesale price list within 24 hours.'); setForm({ name: '', business: '', phone: '', type: 'Eleko', quantity: 20, city: '', notes: '' }) }
  }

  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Wholesale</h1>
      <p className="text-gray-600 text-sm">Buy directly from the makers in Kemta. No middleman. The best prices for boutiques, designers, and resellers.</p>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-white rounded-2xl p-3 shadow text-center"><p className="font-black text-xl">20+ pieces</p><p className="text-xs text-gray-600">Minimum order</p></div>
        <div className="bg-white rounded-2xl p-3 shadow text-center"><p className="font-black text-xl">Up to 30% off</p><p className="text-xs text-gray-600">Compared to retail price</p></div>
        <div className="bg-white rounded-2xl p-3 shadow text-center"><p className="font-black text-xl">5-10 days</p><p className="text-xs text-gray-600">Production time</p></div>
        <div className="bg-white rounded-2xl p-3 shadow text-center"><p className="font-black text-xl">Nationwide</p><p className="text-xs text-gray-600">Delivery anywhere in Nigeria</p></div>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl p-4 shadow mt-4 space-y-2">
        <input required placeholder="Your Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <input placeholder="Business / Shop Name" value={form.business} onChange={e => setForm({ ...form, business: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <input required placeholder="Phone / WhatsApp Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">Type you would like</label>
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-3">
          <option>Eleko</option><option>Oniko</option><option>Alabere</option><option>Batik</option><option>Mixed</option>
        </select>
        <label className="text-xs font-bold">How many pieces?</label>
        <input required type="number" min={20} value={form.quantity} onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3" />
        <input required placeholder="Your City / State e.g. Lagos, Abuja" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <textarea placeholder="Notes — colours, sizes, deadline..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <button className="bg-[#0F1B4D] text-white w-full py-3 rounded-full font-bold">Get Wholesale Price</button>
        {msg && <p className="text-sm text-center">{msg}</p>}
      </form>
    </div>
  )
}
