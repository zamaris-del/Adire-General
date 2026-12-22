'use client'
import { useEffect, useState } from 'react'
import { supabase, ADMIN_PASSWORD } from '../lib/supabase'

type Product = { id: string, name: string, price: number, type: string, image_url: string, description: string, created_at?: string }

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [pass, setPass] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [form, setForm] = useState({ name: '', price: '', type: 'Eleko', image_url: '', description: '' })
  const [msg, setMsg] = useState('')

  async function load() {
    const { data } = await supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })
    if (data) setProducts(data as Product[])
  }
  useEffect(() => { load() }, [])

  const shown = products.filter(p => {
    const matchFilter = filter === 'All' || p.type === filter
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  async function addProduct() {
    if (!form.name || !form.price) return setMsg('Fill name + price')
    setMsg('Saving...')
    const { error } = await supabase.from('products').insert({
      name: form.name, price: Number(form.price), type: form.type,
      image_url: form.image_url || 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=600',
      description: form.description, is_active: true
    })
    if (error) setMsg('Error: ' + error.message)
    else { setMsg('✅ Added!'); setForm({ name: '', price: '', type: 'Eleko', image_url: '', description: '' }); load() }
  }

  async function deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    load()
  }

  return (
    <div className="pt-4 pb-4">
      {/* SHOP HEADER */}
      <div className="bg-[#0F1B4D] rounded-[22px] p-5 text-white relative overflow-hidden">
        <img src="/logo1.png" alt="TAG" className="absolute right-3 top-3 h-12 bg-white rounded-xl p-1 opacity-90" />
        <span className="bg-[#C9A227] text-black text-[10px] font-extrabold px-3 py-1 rounded-full">100% HANDMADE • ABEOKUTA</span>
        <h1 className="text-[32px] font-black leading-none mt-3">Shop Real Adire</h1>
        <p className="text-white/80 text-sm mt-2 max-w-[260px]">No machine prints. No fake. Only original Eleko, Oniko & Alabere — from Kemta.</p>
        <div className="flex gap-2 mt-3 text-[11px] font-bold">
          <span className="bg-white/15 px-3 py-1.5 rounded-full">⭐ 4.9 Rating</span>
          <span className="bg-white/15 px-3 py-1.5 rounded-full">🚚 Fast Delivery</span>
          <span className="bg-white/15 px-3 py-1.5 rounded-full">✅ 1,000+ Sold</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-full shadow flex items-center px-4 mt-4">
        <span>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Adire e.g. Indigo, Olokun, Blue..." className="w-full px-2 py-3 outline-none text-sm bg-transparent" />
      </div>

      {/* FILTERS */}
      <div className="flex gap-2 flex-wrap my-4">
        {[
          { name: 'All', emoji: '✨' },
          { name: 'Eleko', emoji: '🖌️' },
          { name: 'Oniko', emoji: '🌀' },
          { name: 'Alabere', emoji: '🪡' },
          { name: 'Other', emoji: '👗' },
        ].map(t => (
          <button key={t.name} onClick={() => setFilter(t.name)} className={`px-4 py-2.5 rounded-full text-sm font-bold border flex items-center gap-1.5 ${filter === t.name ? 'bg-[#0F1B4D] text-white border-[#0F1B4D] shadow' : 'bg-white border-gray-200'}`}>{t.emoji} {t.name}</button>
        ))}
      </div>

      <p className="text-sm text-gray-500 mb-3">{shown.length} {shown.length === 1 ? 'design' : 'designs'} available • Tap a product to order on WhatsApp</p>

      {shown.length === 0 && (
        <div className="bg-white rounded-2xl p-8 text-center shadow">
          <p className="text-4xl">🧵</p>
          <p className="font-bold mt-2">No product found</p>
          <p className="text-sm text-gray-500">Try another search or filter. Or message us on WhatsApp for custom order.</p>
          <a href="https://wa.me/2340000000000?text=Hello TAG, I want a custom Adire" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-5 py-2.5 rounded-full text-sm font-bold">Ask on WhatsApp</a>
        </div>
      )}

      {/* PRODUCTS */}
      <div className="grid grid-cols-2 gap-3">
        {shown.map((p, i) => (
          <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="relative">
              <img src={p.image_url} alt={p.name} className="w-full h-[190px] object-cover" />
              <span className="absolute top-2 left-2 bg-white/95 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow">{p.type}</span>
              {i === 0 && <span className="absolute top-2 right-2 bg-[#C9A227] text-black text-[10px] font-extrabold px-2.5 py-1 rounded-full">🔥 BEST SELLER</span>}
              {i === 1 && <span className="absolute top-2 right-2 bg-[#0F1B4D] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">✨ NEW</span>}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-[14px] leading-tight line-clamp-2 min-h-[36px]">{p.name}</h3>
              <p className="text-[12px] text-gray-500 line-clamp-2 mt-1 min-h-[32px]">{p.description || 'Original handmade Adire from Kemta, Abeokuta.'}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="font-black text-[16px] text-[#0F1B4D]">₦{Number(p.price).toLocaleString()}</p>
                <span className="text-[11px] text-[#1A7A4A] font-bold">⭐ 4.9</span>
              </div>
              <a href={`https://wa.me/2340000000000?text=I want to buy ${encodeURIComponent(p.name)} - ₦${Number(p.price).toLocaleString()}`} target="_blank" className="block text-center bg-[#1A7A4A] text-white text-[13px] py-2.5 rounded-full mt-2 font-bold">Order on WhatsApp →</a>
              {isAdmin && <button onClick={() => deleteProduct(p.id)} className="w-full text-red-600 text-xs mt-2 font-bold">🗑️ Delete Product</button>}
            </div>
          </div>
        ))}
      </div>

      {/* TRUST STRIP */}
      <div className="bg-[#FFF8E1] rounded-2xl p-4 mt-6 flex gap-3 items-center">
        <span className="text-2xl">🔒</span>
        <p className="text-[13px] text-gray-700"><b>Not sure?</b> We can video call you to show your fabric before you pay. Message us on WhatsApp.</p>
      </div>

      {/* HIDDEN ADMIN - TINY GEAR FOR BOTTOM RIGHT */}
      <button
        onClick={() => setShowAdmin(true)}
        className="fixed bottom-[96px] right-3 z-[90] w-8 h-8 rounded-full bg-black/10 text-black/30 text-[12px] flex items-center justify-center"
        aria-label="Admin"
      >
        ⚙️
      </button>

      {/* ADMIN POPUP - ONLY WHEN YOU CLICK GEAR */}
      {showAdmin && (
        <div className="fixed inset-0 z-[120] bg-black/60 flex items-end justify-center p-4" onClick={() => setShowAdmin(false)}>
          <div className="bg-white w-full max-w-md rounded-[22px] p-5 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg">Admin Only</h3>
              <button onClick={() => setShowAdmin(false)} className="w-8 h-8 bg-gray-100 rounded-full">✕</button>
            </div>
            {!isAdmin ? (
              <div className="mt-3">
                <p className="text-xs text-gray-500">Only Jojolola. Enter password.</p>
                <div className="flex gap-2 mt-2">
                  <input value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" type="password" className="flex-1 border rounded-xl px-3 py-3" />
                  <button onClick={() => { if (pass === ADMIN_PASSWORD) setIsAdmin(true); else alert('Wrong password') }} className="bg-[#0F1B4D] text-white px-4 rounded-full font-bold">Unlock</button>
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                <p className="text-green-600 font-bold text-sm">✅ Admin Unlocked — Welcome</p>
                <input placeholder="Product Name e.g. Indigo Eleko - Olokun" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-2.5" />
                <input placeholder="Price ₦ e.g. 25000" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="w-full border rounded-xl px-3 py-2.5" />
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-2.5"><option>Eleko</option><option>Oniko</option><option>Alabere</option><option>Other</option></select>
                <input placeholder="Photo URL https://..." value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="w-full border rounded-xl px-3 py-2.5" />
                <textarea placeholder="Description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full border rounded-xl px-3 py-2.5" />
                <button onClick={addProduct} className="bg-[#1A7A4A] text-white w-full py-3 rounded-full font-bold">+ Add Product to Shop</button>
                <button onClick={() => { setIsAdmin(false); setShowAdmin(false); setPass('') }} className="w-full py-2 text-sm text-gray-500">Lock Admin</button>
                {msg && <p className="text-sm">{msg}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
