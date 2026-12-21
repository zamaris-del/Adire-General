'use client'
import { useEffect, useState } from 'react'
import { supabase, ADMIN_PASSWORD } from '../../lib/supabase'

type Product = { id: string, name: string, price: number, type: string, image_url: string, description: string }

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState('All')
  const [pass, setPass] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [form, setForm] = useState({ name: '', price: '', type: 'Eleko', image_url: '', description: '' })
  const [msg, setMsg] = useState('')

  async function load() {
    const { data } = await supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })
    if (data) setProducts(data as Product[])
  }
  useEffect(() => { load() }, [])

  const shown = filter === 'All' ? products : products.filter(p => p.type === filter)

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
    <div className="pt-4">
      <h1 className="text-3xl font-black">Shop Adire</h1>
      <p className="text-gray-600 text-sm">Original Adire, handmade in Abeokuta.</p>

      <div className="flex gap-2 flex-wrap my-3">
        {['All', 'Eleko', 'Oniko', 'Alabere'].map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-4 py-2 rounded-full text-sm border ${filter === t ? 'bg-[#0F1B4D] text-white' : 'bg-white'}`}>{t}</button>
        ))}
      </div>

      {shown.length === 0 && <p className="text-gray-500 py-6 text-center">No products yet. Add one below with Admin.</p>}

      <div className="grid grid-cols-2 gap-3">
        {shown.map(p => (
          <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow">
            <img src={p.image_url} alt={p.name} className="w-full h-[180px] object-cover" />
            <div className="p-3">
              <p className="text-[11px] bg-[#FFF8ED] w-fit px-2 py-0.5 rounded-full font-bold">{p.type}</p>
              <h3 className="font-bold text-sm mt-1">{p.name}</h3>
              <p className="text-[12px] text-gray-500 line-clamp-2">{p.description}</p>
              <p className="font-black text-[#0F1B4D] mt-1">₦{Number(p.price).toLocaleString()}</p>
              <a href={`https://wa.me/2340000000000?text=I want to buy ${encodeURIComponent(p.name)} - ₦${p.price}`} target="_blank" className="block text-center bg-[#1A7A4A] text-white text-sm py-2 rounded-full mt-2 font-bold">Order on WhatsApp</a>
              {isAdmin && <button onClick={() => deleteProduct(p.id)} className="w-full text-red-600 text-xs mt-2">Delete</button>}
            </div>
          </div>
        ))}
      </div>

      {/* ADMIN */}
      <div className="bg-white rounded-2xl p-4 shadow mt-6">
        <h3 className="font-bold">Admin Access</h3>
        <p className="text-xs text-gray-500">Only Jojolola.</p>
        {!isAdmin ? (
          <div className="flex gap-2 mt-2">
            <input value={pass} onChange={e => setPass(e.target.value)} placeholder="Enter admin password" type="password" className="flex-1 border rounded-xl px-3 py-2" />
            <button onClick={() => { if (pass === ADMIN_PASSWORD) setIsAdmin(true); else alert('Wrong password') }} className="bg-[#0F1B4D] text-white px-4 rounded-full font-bold">Unlock</button>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <p className="text-green-600 font-bold text-sm">✅ Admin Unlocked</p>
            <input placeholder="Product Name e.g. Indigo Eleko - Olokun" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-3 py-2" />
            <input placeholder="Price ₦ e.g. 25000" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="w-full border rounded-xl px-3 py-2" />
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-2"><option>Eleko</option><option>Oniko</option><option>Alabere</option><option>Other</option></select>
            <input placeholder="Photo URL https://..." value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="w-full border rounded-xl px-3 py-2" />
            <textarea placeholder="Description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full border rounded-xl px-3 py-2" />
            <button onClick={addProduct} className="bg-[#1A7A4A] text-white w-full py-3 rounded-full font-bold">+ Add Product to Shop</button>
            {msg && <p className="text-sm">{msg}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
