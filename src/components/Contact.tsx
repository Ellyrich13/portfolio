import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { validateContactForm } from '../utils/validation'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function validate(): boolean {
    const next = validateContactForm(name, email, message)
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/xgogbgjb', {
        method: 'POST',
        body: JSON.stringify({ name, email, message }),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      })
      if (response.ok) {
        setStatus('sent')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Contact</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mx-auto md:mx-0 mb-8" />
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border text-slate-900 dark:text-white placeholder-slate-400 ${
                errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Your email"
              className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border text-slate-900 dark:text-white placeholder-slate-400 ${
                errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message"
              aria-label="Your message"
              rows={5}
              className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border text-slate-900 dark:text-white placeholder-slate-400 ${
                errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
              }`}
            />
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-slate-800 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition mx-auto md:mx-0 block disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {status === 'sent' && (
            <p className="flex items-center justify-center md:justify-start gap-2 text-green-600 dark:text-green-400">
              <CheckCircle2 size={16} /> Message sent — thank you!
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center justify-center md:justify-start gap-2 text-red-600 dark:text-red-400">
              <AlertCircle size={16} /> Something went wrong. Please try again.
            </p>
          )}
        </form>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-6">
          Professional references available on request.
        </p>
      </div>
    </section>
  )
}

export default Contact