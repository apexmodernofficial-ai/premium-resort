'use client'

import { useState } from 'react'
import { Send, Loader2, CheckCircle } from 'lucide-react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
        return
      }

      setStatus('success')
      setMessage('Thank you for subscribing!')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Failed to subscribe. Please try again.')
    }
  }

  return (
    <div className="max-w-md">
      <h4 className="text-white font-semibold mb-2">Stay Inspired</h4>
      <p className="text-gray-400 text-sm mb-4">
        Subscribe for exclusive offers, new experiences, and resort news.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          required
          className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light text-sm"
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-50 transition-colors text-white"
        >
          {status === 'loading' ? (
            <Loader2 size={18} className="animate-spin" />
          ) : status === 'success' ? (
            <CheckCircle size={18} />
          ) : (
            <Send size={18} />
          )}
        </button>
      </form>

      {status === 'success' && (
        <p className="mt-2 text-green-400 text-sm">{message}</p>
      )}
      {status === 'error' && (
        <p className="mt-2 text-red-400 text-sm">{message}</p>
      )}
    </div>
  )
}
