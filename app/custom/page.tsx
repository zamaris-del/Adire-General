'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Custom() {
  const [form, setForm] = useState({ name: '', phone: '', type: 'Eleko', colours: '', design: '', quantity: 1, date_needed: '', notes: '' })
  const [msg, setMsg] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    setMsg('Sending...')
    const { error } = await supabase.from('custom_orders').insert({
      name: form.name, phone: form.phone, type: form.type,
      colours: form.colours, design: form.design, quantity: form.quantity,
      date_needed: form.date_needed, notes: form.notes, status: 'pending'
    })
    if (error) setMsg('Error: ' + error.message)
    else { setMsg('Thank you! Your request has been received. We will contact you on WhatsApp with the price and a sample within 24 hours.'); setForm({ name: '', phone: '', type: 'Eleko', colours: '', design: '', quantity: 1, date_needed: '', notes: '' }) }
  }

  return (
    <div className="pt-4 pb-4">
      <h1 className="text-3xl font-black">Custom Order</h1>
      <p className="text-gray-600 text-sm">Your name, your colours, your pattern. Handmade for you in Kemta, Abeokuta.</p>

      <div className="bg-[#0F1B4D] text-white rounded-2xl p-4 mt-4">
        <h3 className="font-bold">How It Works:</h3>
        <p className="text-white/80 text-sm mt-1">1. Fill in the form below<br/>2. We will send you the price and a sample on WhatsApp<br/>3. You pay 50% to begin production<br/>4. Your order will be ready in 5-10 days<br/>5. Delivery available, or pick up from Shop A or Shop B</p>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl p-4 shadow mt-4 space-y-2">
        <input required placeholder="Your Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <input required placeholder="Phone / WhatsApp Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">Adire Type</label>
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-3">
          <option>Eleko</option><option>Oniko</option><option>Alabere</option><option>Batik</option><option>Oshi</option><option>Alabela</option><option>Mixed (Eleko + Oniko)</option>
        </select>
        <input required placeholder="Colours e.g. Indigo and White, Red and Yellow" value={form.colours} onChange={e => setForm({ ...form, colours: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <input placeholder="Design / Pattern e.g. Your name, Olokun, Wedding design" value={form.design} onChange={e => setForm({ ...form, design: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">How many yards / pieces?</label>
        <input required type="number" min={1} value={form.quantity} onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3" />
        <label className="text-xs font-bold">When do you need it?</label>
        <input type="date" value={form.date_needed} onChange={e => setForm({ ...form, date_needed: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <textarea placeholder="Additional notes — e.g. For a wedding, aso-ebi, for your brand..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
        <button className="bg-[#C9A227] text-black w-full py-3 rounded-full font-bold">Send Custom Request</button>
        {msg && <p className="text-sm text-center">{msg}</p>}
      </form>

      <p className="text-center text-sm text-gray-500 mt-3">Or message us directly: <a href="https://wa.me/2340000000000?text=Hello TAG, I want a custom Adire order" className="text-green-700 font-bold">Chat on WhatsApp</a></p>
    </div>
  )
}
