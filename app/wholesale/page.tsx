'use client'
import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Wholesale() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', type: 'Eleko', quantity: 20, city: '', notes: '' })
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(e: any) {
    e.preventDefault()
    setSending(true)
    setMsg('Sending your request...')
    const { error } = await supabase.from('wholesale_requests').insert({
      name: form.name, business: form.business, phone: form.phone,
      type: form.type, quantity: form.quantity, city: form.city,
      notes: form.notes, status: 'pending'
    })
    setSending(false)
    if (error) setMsg('Error: ' + error.message)
    else {
      setMsg('Thank you! Your request has been received. We will contact you with our wholesale price list within 24 hours.')
      setForm({ name: '', business: '', phone: '', type: 'Eleko', quantity: 20, city: '', notes: '' })
    }
  }

  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HERO 7 BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img src="/hero/hero7.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      <div className="relative">
        {/* HEADER */}
        <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white relative overflow-hidden">
          <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">DIRECT FROM MAKERS • NO MIDDLEMAN</span>
          <h1 className="text-[32px] font-black leading-none mt-3">Wholesale</h1>
          <p className="text-white/80 text-sm mt-2 max-w-[300px]">Buy directly from the makers in Kemta. The best prices for boutiques, designers, and resellers.</p>
          <div className="flex gap-2 mt-3 text-[11px] font-bold">
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Up To 30% Off Retail</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Nationwide Delivery</span>
          </div>
        </div>

        {/* BENEFITS */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-[22px]">📦</p>
            <p className="font-black text-[18px] mt-1">20+ Pieces</p>
            <p className="text-[12px] text-gray-600">Minimum order</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-[22px]">💰</p>
            <p className="font-black text-[18px] mt-1">Up To 30% Off</p>
            <p className="text-[12px] text-gray-600">Compared to retail price</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-[22px]">⏰</p>
            <p className="font-black text-[18px] mt-1">5-10 Days</p>
            <p className="text-[12px] text-gray-600">Production time</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow text-center">
            <p className="text-[22px]">🚚</p>
            <p className="font-black text-[18px] mt-1">Nationwide</p>
            <p className="text-[12px] text-gray-600">Delivery anywhere in Nigeria</p>
          </div>
        </div>

        {/* WHY BUY FROM US */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-lg">
          <h3 className="font-black text-[16px]">Why Buy Wholesale From TAG?</h3>
          <div className="space-y-2.5 mt-3 text-[13px]">
            <p><span className="font-bold">✅ Original Only:</span> Every piece is handmade. We never sell fake prints as original.</p>
            <p><span className="font-bold">✅ Consistent Quality:</span> Same colours, same quality, on every batch.</p>
            <p><span className="font-bold">✅ Your Brand:</span> We can make your own colours, patterns, and labels.</p>
            <p><span className="font-bold">✅ Fair Prices:</span> You buy from the makers, so your profit stays with you.</p>
          </div>
        </div>

        {/* WHO IS IT FOR */}
        <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4">
          <h3 className="font-black text-[15px]">Perfect For:</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="bg-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm">Boutiques</span>
            <span className="bg-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm">Fashion Designers</span>
            <span className="bg-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm">Resellers</span>
            <span className="bg-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm">Aso-Ebi Planners</span>
            <span className="bg-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm">Exporters</span>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="bg-white rounded-2xl p-4 shadow-lg mt-4 space-y-3">
          <h3 className="font-black text-[16px]">Get Your Wholesale Price List</h3>
          <p className="text-[13px] text-gray-600">Fill this form. We will send you the full price list on WhatsApp within 24 hours.</p>

          <div>
            <label className="text-xs font-bold text-gray-700">Your Full Name *</label>
            <input required placeholder="Example: Adaeze Okafor" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Business / Shop Name</label>
            <input placeholder="Example: Ada Fashion House" value={form.business} onChange={e => setForm({ ...form, business: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
            <p className="text-[11px] text-gray-500 mt-1">Leave blank if you do not have a business name yet.</p>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Phone / WhatsApp Number *</label>
            <input required placeholder="Example: 0803 123 4567" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Type You Would Like *</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1 bg-white">
              <option>Eleko</option>
              <option>Oniko</option>
              <option>Alabere</option>
              <option>Batik</option>
              <option>Oshi</option>
              <option>Alabela</option>
              <option>Mixed (Eleko + Oniko)</option>
              <option>Mixed Types - Send Me Full List</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-700">How Many Pieces? *</label>
              <input required type="number" min={20} placeholder="20" value={form.quantity} onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3 mt-1" />
              <p className="text-[11px] text-gray-500 mt-1">Minimum is 20 pieces</p>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700">Your City / State *</label>
              <input required placeholder="Example: Lagos" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
              <p className="text-[11px] text-gray-500 mt-1">For delivery cost</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Notes</label>
            <textarea placeholder="Example: Colours, sizes, deadline, I need my brand label..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" rows={3} />
          </div>

          <button disabled={sending} className="bg-[#0F1B4D] text-white w-full py-3.5 rounded-full font-bold disabled:opacity-50">
            {sending ? 'Sending...' : 'Get Wholesale Price'}
          </button>

          {msg && <p className="text-sm text-center font-bold bg-green-50 text-green-700 rounded-xl p-3">{msg}</p>}

          <p className="text-[11px] text-center text-gray-500">No payment is needed now. You will only pay after you approve the price list and sample.</p>
        </form>

        {/* HELP BOX */}
        <div className="bg-[#0F1B4D] rounded-2xl p-5 mt-4 text-center text-white">
          <h3 className="font-black text-lg">Need A Large Order Urgently?</h3>
          <p className="text-sm text-white/80 mt-1">For 100 pieces or more, message us directly for a faster production plan.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, I want a wholesale order" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
