'use client';

import { useState } from 'react';
import StoreLayout from '@/components/layout/StoreLayout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/contact', form);
      toast.success('Message sent! We will reply within 24 hours.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch { toast.error('Failed. Please try WhatsApp instead.'); }
    finally { setLoading(false); }
  };

  return (
    <StoreLayout>
      <div className="bg-gradient-to-br from-[#1B2A6B] to-[#0e1530] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h1 className="font-display text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-gray-400 max-w-lg mx-auto">For wholesale inquiries, catalog requests, and bulk orders.</p>
        </div>
      </div>

      <div className="bg-[#25D366] py-4">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-bold text-sm">⚡ Fastest response via WhatsApp!</p>
          <a href="https://wa.me/917870863410?text=Hello! I need wholesale catalog and pricing." target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-[#25D366] px-5 py-2 text-sm font-bold hover:bg-gray-100 transition-colors">
            <FaWhatsapp size={18} /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-[#1B2A6B] mb-5">Our Details</h3>
            {[
              { icon: FiMapPin, title: 'Factory Address', text: 'House No. 2154, Street No. 3,\nKuldeep Nagar, Basti Jodhewal,\nLudhiana, Punjab – 141007' },
              { icon: FiPhone, title: 'Phone / WhatsApp', text: '+91 78708 63410' },
              { icon: FiMail, title: 'Email', text: 'jyotigarment@gmail.com' },
              { icon: FiClock, title: 'Working Hours', text: 'Mon – Sat: 9am – 7pm\nSunday: Closed' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 p-4 bg-[#F8F9FC]">
                <div className="w-10 h-10 bg-[#1B2A6B] flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#1B2A6B] text-sm">{item.title}</p>
                  <p className="text-gray-500 text-sm mt-0.5 whitespace-pre-line">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-white shadow-luxury p-8">
            <h3 className="font-display text-xl font-bold text-[#1B2A6B] mb-6">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Name *</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your name" className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Email *</label>
                  <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="your@email.com" className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Phone</label>
                  <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Subject</label>
                  <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className="input-field bg-white">
                    <option value="">Select subject</option>
                    <option>Wholesale Inquiry</option>
                    <option>Catalog Request</option>
                    <option>Custom Order</option>
                    <option>Pricing Query</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase mb-1.5 block">Message *</label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} placeholder="Tell us about your requirements..." className="input-field resize-none" />
              </div>
              <button type="submit" disabled={loading} className="btn-navy flex items-center gap-2 disabled:opacity-60">
                <FiSend size={16} /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
