'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Something went wrong')
        return
      }

      setStatus('success')
      setFeedback('Thank you for your message. Our concierge will respond within 24 hours.')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch {
      setStatus('error')
      setFeedback('Failed to send message. Please try again.')
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+960 123 4567', '+1 888 555 0199'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['reservations@azurehaven.com', 'concierge@azurehaven.com'],
    },
    {
      icon: MapPin,
      title: 'Location',
      details: ['North Male Atoll', 'Maldives, Indian Ocean'],
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Concierge: 24/7', 'Check-in: 2:00 PM', 'Check-out: 12:00 PM'],
    },
  ]

  return (
    <>
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-white/70 max-w-lg mx-auto">
            Our concierge team is ready to craft your perfect tropical escape.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>
              <p className="text-gray-500 mb-10">
                Whether you have questions about our villas, want to arrange a special
                experience, or are ready to book your stay — we are here to help.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon size={22} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      {item.details.map((d) => (
                        <p key={d} className="text-gray-500 text-sm">
                          {d}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative h-64 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=600&q=80"
                  alt="Resort location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Send a Message
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="input-label">Full Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Phone (optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 234 567 8900"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your dream vacation..."
                      required
                      rows={5}
                      className="input-field resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="btn-primary w-full mt-6"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle size={18} />
                      Sent Successfully
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <p className="mt-3 text-green-600 text-sm">{feedback}</p>
                )}
                {status === 'error' && (
                  <p className="mt-3 text-red-600 text-sm">{feedback}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
