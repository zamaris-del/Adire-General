'use client'
import { useEffect, useState } from 'react'
import { supabase, ADMIN_PASSWORD } from '../lib/supabase'

type Product = { id: string, name: string, price: number, type: string, image_url: string, description: string }

const HERO_SLIDES = ['/hero/hero1.jpg', '/hero/hero2.jpg']

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [pass, setPass] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [form, setForm] = useState({ name: '', price: '', type: 'Eleko', description: '' })
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [msg, setMsg] = useState('')
  const [uploading, setUploading] = useState(false)
  const [slide, setSlide] = useState(0)

  // SLIDESHOW - CHANGE EVERY 5 SECONDS
  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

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

  function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function addProduct() {
    if (!form.name || !form.price) return setMsg('Fill name + price')
    if (!file) return setMsg('Please pick a photo from your phone first')
    setUploading(true)
    setMsg('Uploading photo...')

    const fileName = `${Date.now()}-${file.name.replace(/\s/g, '-')}`
    const { error: uploadError } = await supabase.storage.from('products').upload(fileName, file)
    if (uploadError) { setMsg('Upload Error: ' + uploadError.message + ' — Go create bucket "products" in Supabase Storage'); setUploading(false); return }

    const { data: urlData } = supabase.storage.from('products').getPublicUrl(fileName)
    const image_url = urlData.publicUrl

    const { error } = await supabase.from('products').insert({
      name: form.name, price: Number(form.price), type: form.type,
      image_url, description: form.description, is_active: true
    })
    setUploading(false)
    if (error) setMsg('Error: ' + error.message)
    else {
      setMsg('✅ Added!')
      setForm({ name: '', price: '', type: 'Eleko', description: '' })
      setFile(null); setPreview('')
      load()
      setTimeout(() => setShowAdmin(false), 800)
    }
  }

  async function deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    load()
  }

  return (
    <div className="pt-4 pb-4 -mx-4 px-4 min-h-screen relative overflow-hidden">
      {/* HERO SLIDESHOW BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        {HERO_SLIDES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        {/* SOFT WHITE COVER SO PRODUCTS STILL CLEAR */}
        <div className="absolute inset-0 bg-[#FFF8ED]/85 backdrop-blur-[1px]" />
      </div>

      <div className="relative">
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
          {/* SLIDE DOTS */}
          <div className="flex gap-1.5 mt-4">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-[#C9A227]' : 'w-1.5 bg-white/40'}`} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-full shadow flex items-center px-4 mt-4">
          <span>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Adire..." className="w-full px-2 py-3 outline-none text-sm bg-transparent" />
        </div>

        <div className="flex gap-2 flex-wrap my-4">
          {[{ name: 'All', emoji: '✨' },{ name: 'Eleko', emoji: '🖌️' },{ name: 'Oniko', emoji: '🌀' },{ name: 'Alabere', emoji: '🪡' },{ name: 'Other', emoji: '👗' }].map(t => (
            <button key={t.name} onClick={() => setFilter(t.name)} className={`px-4 py-2.5 rounded-full text-sm font-bold border ${filter === t.name ? 'bg-[#0F1B4D] text-white' : 'bg-white'}`}>{t.emoji} {t.name}</button>
          ))}
        </div>

        <p className="text-sm text-gray-600 mb-3">{shown.length} designs available</p>

        {shown.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center shadow">
            <p className="text-4xl">🧵</p>
            <p className="font-bold mt-2">No product found</p>
            <p className="text-sm text-gray-500">Try another search or filter. Or message us on WhatsApp for custom order.</p>
            <a href="https://wa.me/2340000000000?text=Hello TAG, I want a custom Adire" target="_blank" className="inline-block mt-3 bg-[#1A7A4A] text-white px-5 py-2.5 rounded-full text-sm font-bold">Ask on WhatsApp</a>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          {shown.map((p, i) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border">
              <div className="relative">
                <img src={p.image_url} alt={p.name} className="w-full h-[190px] object-cover" />
                <span className="absolute top-2 left-2 bg-white/95 text-[10px] font-extrabold px-2.5 py-1 rounded-full">{p.type}</span>
                {i === 0 && <span className="absolute top-2 right-2 bg-[#C9A227] text-black text-[10px] font-extrabold px-2.5 py-1 rounded-full">🔥 BEST SELLER</span>}
                {i === 1 && <span className="absolute top-2 right-2 bg-[#0F1B4D] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">✨ NEW</span>}
              </div>
              <div className="p-3">
                <h3 className="font-bold text-[14px] leading-tight line-clamp-2 min-h-[36px]">{p.name}</h3>
                <p className="text-[12px] text-gray-500 line-clamp-2 mt-1 min-h-[32px]">{p.description || 'Original handmade Adire from Kemta.'}</p>
                <p className="font-black text-[16px] text-[#0F1B4D] mt-2">₦{Number(p.price).toLocaleString()}</p>
                <a href={`https://wa.me/2340000000000?text=I want to buy ${encodeURIComponent(p.name)} - ₦${Number(p.price).toLocaleString()}`} target="_blank" className="block text-center bg-[#1A7A4A] text-white text-[13px] py-2.5 rounded-full mt-2 font-bold">Order on WhatsApp →</a>
                {isAdmin && <button onClick={() => deleteProduct(p.id)} className="w-full text-red-600 text-xs mt-2 font-bold">🗑️ Delete</button>}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF8E1] rounded-2xl p-4 mt-6 flex gap-3 items-center">
          <span className="text-2xl">🔒</span>
          <p className="text-[13px] text-gray-700"><b>Not sure?</b> We can video call you to show your fabric before you pay. Message us on WhatsApp.</p>
        </div>
      </div>

      {/* HIDDEN ADMIN GEAR */}
      <button onClick={() => setShowAdmin(true)} className="fixed bottom-[96px] right-3 z-[90] w-8 h-8 rounded-full bg-black/10 text-black/30 text-[12px] flex items-center justify-center">⚙️</button>

      {showAdmin && (
        <div className="fixed inset-0 z-[120] bg-black/60 flex items-end justify-center p-4" onClick={() => setShowAdmin(false)}>
          <div className="bg-white w-full max-w-md rounded-[22px] p-5 max-h-[88vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg">Admin Only</h3>
              <button onClick={() => setShowAdmin(false)} className="w-8 h-8 bg-gray-100 rounded-full">✕</button>
            </div>
            {!isAdmin ? (
              <div className="mt-3">
                <div className="flex gap-2 mt-2">
                  <input value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" type="password" className="flex-1 border rounded-xl px-3 py-3" />
                  <button onClick={() => { if (pass === ADMIN_PASSWORD) setIsAdmin(true); else alert('Wrong password') }} className="bg-[#0F1B4D] text-white px-4 rounded-full font-bold">Unlock</button>
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                <p className="text-green-600 font-bold text-sm">✅ Admin Unlocked — Welcome</p>
                <input placeholder="Product Name e.g. Indigo Eleko - Olokun" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
                <input placeholder="Price ₦ e.g. 25000" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-3"><option>Eleko</option><option>Oniko</option><option>Alabere</option><option>Other</option></select>
                <label className="block border-2 border-dashed border-gray-300 rounded-2xl p-4 text-center cursor-pointer bg-gray-50">
                  {preview ? (
                    <img src={preview} alt="Preview" className="w-full h-[180px] object-cover rounded-xl" />
                  ) : (
                    <div>
                      <p className="text-4xl">📸</p>
                      <p className="font-bold mt-1">Tap to Choose Photo</p>
                      <p className="text-xs text-gray-500">From your phone gallery / camera</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={onPickFile} className="hidden" />
                </label>
                {preview && <button onClick={() => { setFile(null); setPreview('') }} className="text-xs text-red-500 font-bold">Remove photo, choose another</button>}
                <textarea placeholder="Description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full border rounded-xl px-3 py-3" />
                <button onClick={addProduct} disabled={uploading} className="bg-[#1A7A4A] text-white w-full py-3.5 rounded-full font-bold disabled:opacity-50">{uploading ? 'Uploading...' : '+ Add Product to Shop'}</button>
                <button onClick={() => { setIsAdmin(false); setShowAdmin(false); setPass('') }} className="w-full py-2 text-sm text-gray-500">Lock Admin</button>
                {msg && <p className="text-sm text-center font-bold">{msg}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
