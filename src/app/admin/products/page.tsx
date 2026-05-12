'use client';

import { useEffect, useState, useRef } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { FiPlus, FiEdit, FiTrash2, FiX, FiUpload, FiSave } from 'react-icons/fi';

const CATEGORIES = ['Jackets','Shirts','T-Shirts','Jeans','Kurtas','Ethnic Wear','Casual Wear','Winter Wear','Sportswear','Men','Kids'];
const ALL_SIZES = ['XS','S','M','L','XL','XXL','2XL','28','30','32','34','36','38','2Y','4Y','6Y','8Y','10Y','Free Size'];

const emptyForm = {
  name: '', description: '', price: '', discountPrice: '', category: 'Jackets',
  sizes: [] as string[], colors: '', stock: '', moq: '12',
  featured: false, newArrival: false, images: [] as string[],
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchProducts = () => {
    setLoading(true);
    axios.get('/api/products?limit=100').then(r => setProducts(r.data.products)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => { setForm({ ...emptyForm }); setEditId(null); setModalOpen(true); };
  const openEdit = (p: any) => {
    setForm({ name: p.name, description: p.description, price: p.price, discountPrice: p.discountPrice || '', category: p.category, sizes: p.sizes || [], colors: (p.colors || []).join(', '), stock: p.stock, moq: p.moq || '12', featured: p.featured, newArrival: p.newArrival, images: p.images || [] });
    setEditId(p._id); setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`);
    toast.success('Deleted'); fetchProducts();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const { data } = await axios.post('/api/upload', { image: reader.result });
        setForm(p => ({ ...p, images: [...p.images, data.url] }));
        toast.success('Image uploaded');
      } catch { toast.error('Upload failed — check Cloudinary settings'); }
      finally { setUploading(false); }
    };
    reader.readAsDataURL(file);
  };

  const toggleSize = (size: string) => setForm(p => ({ ...p, sizes: p.sizes.includes(size) ? p.sizes.filter(s => s !== size) : [...p.sizes, size] }));

  const handleSave = async () => {
    if (!form.name || !form.price || !form.stock) { toast.error('Fill required fields'); return; }
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined, stock: Number(form.stock), moq: Number(form.moq) || 12, colors: form.colors.split(',').map((c: string) => c.trim()).filter(Boolean) };
      if (editId) { await axios.put(`/api/products/${editId}`, payload); toast.success('Updated!'); }
      else { await axios.post('/api/products', payload); toast.success('Product created!'); }
      setModalOpen(false); fetchProducts();
    } catch (err: any) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">{products.length} products</p>
          <button onClick={openCreate} className="btn-navy flex items-center gap-2 text-sm py-2">
            <FiPlus size={16} /> Add Product
          </button>
        </div>

        <div className="bg-white shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#1B2A6B] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Product</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Price</th>
                  <th className="px-4 py-3 text-left">MOQ</th>
                  <th className="px-4 py-3 text-left">Stock</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? <tr><td colSpan={6} className="text-center py-10 text-gray-400">Loading...</td></tr>
                  : products.map((p) => (
                    <tr key={p._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {p.images?.[0] && <div className="relative w-10 h-12 flex-shrink-0"><Image src={p.images[0]} alt={p.name} fill className="object-cover" /></div>}
                          <div>
                            <p className="font-semibold text-[#1B2A6B] line-clamp-1">{p.name}</p>
                            {p.featured && <span className="text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 mr-1">Featured</span>}
                            {p.newArrival && <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5">New</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{p.category}</td>
                      <td className="px-4 py-3">
                        {p.discountPrice ? <><p className="font-bold text-[#C8102E]">₹{p.discountPrice}</p><p className="text-xs text-gray-400 line-through">₹{p.price}</p></> : <p className="font-semibold">₹{p.price}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <span className="bg-[#D4AF37]/20 text-[#b8962e] text-xs font-bold px-2 py-1">{p.moq || 12} pcs</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`font-semibold ${p.stock < 50 ? 'text-red-500' : 'text-green-600'}`}>{p.stock}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => openEdit(p)} className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded"><FiEdit size={16} /></button>
                          <button onClick={() => handleDelete(p._id)} className="p-2 hover:bg-red-50 hover:text-red-600 rounded"><FiTrash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-luxury-lg">
            <div className="flex items-center justify-between p-5 border-b bg-[#1B2A6B] text-white">
              <h3 className="font-display font-bold text-lg">{editId ? 'Edit Product' : 'Add Product'}</h3>
              <button onClick={() => setModalOpen(false)}><FiX size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {/* Images */}
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Product Images</label>
                <div className="flex gap-2 flex-wrap mb-2">
                  {form.images.map((img, i) => (
                    <div key={i} className="relative w-20 h-24">
                      <Image src={img} alt="" fill className="object-cover" />
                      <button onClick={() => setForm(p => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }))} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">×</button>
                    </div>
                  ))}
                  <button onClick={() => fileRef.current?.click()} disabled={uploading} className="w-20 h-24 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-[#1B2A6B] transition-colors">
                    <FiUpload size={20} />
                    <span className="text-xs mt-1">{uploading ? '...' : 'Upload'}</span>
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Product Name *</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="input-field" placeholder="e.g. Premium Bomber Jacket" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Description *</label>
                  <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} className="input-field resize-none" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Price per pc (₹) *</label>
                  <input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="input-field" placeholder="850" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Discount Price (₹)</label>
                  <input type="number" value={form.discountPrice} onChange={e => setForm(p => ({ ...p, discountPrice: e.target.value }))} className="input-field" placeholder="699" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Category *</label>
                  <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className="input-field bg-white">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Stock (total pcs) *</label>
                  <input type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} className="input-field" placeholder="500" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#D4AF37] uppercase mb-1.5 block">⚡ MOQ (Min. Order Qty)</label>
                  <input type="number" value={form.moq} onChange={e => setForm(p => ({ ...p, moq: e.target.value }))} className="input-field border-[#D4AF37]" placeholder="12" />
                  <p className="text-xs text-gray-400 mt-1">Default: 12 pcs (1 dozen)</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Colors (comma separated)</label>
                  <input value={form.colors} onChange={e => setForm(p => ({ ...p, colors: e.target.value }))} className="input-field" placeholder="Navy, Black, White" />
                </div>
              </div>

              {/* Sizes */}
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map(s => (
                    <button key={s} type="button" onClick={() => toggleSize(s)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-all ${form.sizes.includes(s) ? 'bg-[#1B2A6B] border-[#1B2A6B] text-white' : 'border-gray-300 hover:border-[#1B2A6B]'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} className="accent-[#1B2A6B] w-4 h-4" />
                  Featured Product
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
                  <input type="checkbox" checked={form.newArrival} onChange={e => setForm(p => ({ ...p, newArrival: e.target.checked }))} className="accent-[#C8102E] w-4 h-4" />
                  New Arrival
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} disabled={saving} className="btn-navy flex items-center gap-2 text-sm py-2.5 disabled:opacity-60">
                  <FiSave size={16} /> {saving ? 'Saving...' : 'Save Product'}
                </button>
                <button onClick={() => setModalOpen(false)} className="btn-outline text-sm py-2.5">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
