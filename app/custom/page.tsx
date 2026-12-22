'use client'
import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Custom() {
  const [form, setForm] = useState({ name: '', phone: '', type: 'Eleko', colours: '', design: '', quantity: 1, date_needed: '', notes: '' })
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(e: any) {
    e.preventDefault()
    setSending(true)
    setMsg('Sending your request...')
    const { error } = await supabase.from('custom_orders').insert({
      name: form.name, phone: form.phone, type: form.type,
      colours: form.colours, design: form.design, quantity: form.quantity,
      date_needed: form.date_needed || null, notes: form.notes, status: 'pending'
    })
    setSending(false)
    if (error) setMsg('Error: ' + error.message)
    else {
      setMsg('Thank you! Your request has been received. We will contact you on WhatsApp with the price and a sample within 24 hours.')
      setForm({ name: '', phone: '', type: 'Eleko', colours: '', design: '', quantity: 1, date_needed: '', notes: '' })
    }
  }

  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HERO 8 BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img src="/hero/hero8.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      <div className="relative">
        {/* HEADER */}
        <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white relative overflow-hidden">
          <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">MADE FOR YOU • 100% HANDMADE</span>
          <h1 className="text-[32px] font-black leading-none mt-3">Custom Order</h1>
          <p className="text-white/80 text-sm mt-2 max-w-[300px]">Your name, your colours, your pattern. Handmade for you in Kemta, Abeokuta.</p>
          <div className="flex gap-2 mt-3 text-[11px] font-bold">
            <span className="bg-white/15 px-3 py-1.5 rounded-full">No Two Pieces The Same</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">Ready In 5-10 Days</span>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-lg">
          <h3 className="font-black text-[16px]">How It Works</h3>
          <div className="space-y-3 mt-3">
            <div className="flex gap-3">
              <span className="w-7 h-7 shrink-0 bg-[#0F1B4D] text-white rounded-full flex items-center justify-center text-[13px] font-bold">1</span>
              <div><p className="font-bold text-[14px]">Fill The Form Below</p><p className="text-[13px] text-gray-600">Tell us your type, colours, design, and quantity.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="w-7 h-7 shrink-0 bg-[#0F1B4D] text-white rounded-full flex items-center justify-center text-[13px] font-bold">2</span>
              <div><p className="font-bold text-[14px]">We Send Price And Sample</p><p className="text-[13px] text-gray-600">Within 24 hours on WhatsApp, with a photo or video sample.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="w-7 h-7 shrink-0 bg-[#0F1B4D] text-white rounded-full flex items-center justify-center text-[13px] font-bold">3</span>
              <div><p className="font-bold text-[14px]">You Pay 50% To Start</p><p className="text-[13px] text-gray-600">Production starts only after your 50% deposit is confirmed.</p></div>
            </div>
            <div className="flex gap-3">
              <span className="w-7 h-7 shrink-0 bg-[#0F1B4D] text-white rounded-full flex items-center justify-center text-[13px] font-bold">4</span>
              <div><p className="font-bold text-[14px]">We Produce And Deliver</p><p className="text-[13px] text-gray-600">Ready in 5-10 days. Delivery available, or pickup from Shop A or Shop B.</p></div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="bg-white rounded-2xl p-4 shadow-lg mt-4 space-y-3">
          <h3 className="font-black text-[16px]">Tell Us What You Want</h3>

          <div>
            <label className="text-xs font-bold text-gray-700">Your Full Name *</label>
            <input required placeholder="Example: Adaeze Okafor" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Phone / WhatsApp Number *</label>
            <input required placeholder="Example: 0803 123 4567" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
            <p className="text-[11px] text-gray-500 mt-1">We will contact you on this number on WhatsApp.</p>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Adire Type *</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1 bg-white">
              <option>Eleko</option>
              <option>Oniko</option>
              <option>Alabere</option>
              <option>Batik</option>
              <option>Oshi</option>
              <option>Alabela</option>
              <option>Mixed (Eleko + Oniko)</option>
              <option>Not Sure - Please Advise Me</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Colours You Want *</label>
            <input required placeholder="Example: Indigo and White, Red and Yellow" value={form.colours} onChange={e => setForm({ ...form, colours: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Design / Pattern</label>
            <input placeholder="Example: My name, Olokun, Wedding design, My brand logo" value={form.design} onChange={e => setForm({ ...form, design: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-700">Quantity *</label>
              <input required type="number" min={1} placeholder="1" value={form.quantity} onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-3 mt-1" />
              <p className="text-[11px] text-gray-500 mt-1">Yards or pieces</p>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700">Date Needed</label>
              <input type="date" value={form.date_needed} onChange={e => setForm({ ...form, date_needed: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" />
              <p className="text-[11px] text-gray-500 mt-1">For wedding or event</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700">Additional Notes</label>
            <textarea placeholder="Example: For a wedding, aso-ebi, for my brand, I need it urgent..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full border rounded-xl px-3 py-3 mt-1" rows={3} />
          </div>

          <button disabled={sending} className="bg-[#C9A227] text-black w-full py-3.5 rounded-full font-bold disabled:opacity-50">
            {sending ? 'Sending...' : 'Send Custom Request'}
          </button>

          {msg && <p className="text-sm text-center font-bold bg-green-50 text-green-700 rounded-xl p-3">{msg}</p>}

          <p className="text-[11px] text-center text-gray-500">By sending, you agree that we will contact you on WhatsApp. No payment is taken until you approve the price and sample.</p>
        </form>

        {/* TRUST BOX */}
        <div className="bg-[#FFF8ED] border border-[#C9A227] rounded-2xl p-4 mt-4 text-center">
          <h3 className="font-bold">Need Help Deciding?</h3>
          <p className="text-sm text-gray-600 mt-1">Not sure about type or colours? Message us and we will guide you for free.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, I want a custom Adire order" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-6 py-3 rounded-full text-sm font-bold">Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
