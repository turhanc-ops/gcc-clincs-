
import Head from 'next/head'
import Header from '../components/Header'
import { useState } from 'react'

export default function Claim() {
  const [status, setStatus] = useState<string | null>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form).entries())
    setStatus('Submitting...')
    const res = await fetch('/api/claim', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(body)})
    if (res.ok) setStatus('Thanks! We will reach out shortly.')
    else setStatus('Something went wrong. Please email us.')
  }

  return (
    <>
      <Head><title>Claim your clinic — AestheticsHub Dubai</title></Head>
      <Header />
      <main className="container py-8 space-y-6">
        <section className="card p-6 space-y-3">
          <h1 className="text-2xl font-semibold">Claim your listing</h1>
          <form onSubmit={submit} className="grid gap-3">
            <input name="clinic_id" placeholder="Clinic ID (from the URL)" className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2" />
            <input name="name" placeholder="Your name" className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2" />
            <input name="email" placeholder="Work email" className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2" />
            <input name="phone" placeholder="Phone" className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2" />
            <textarea name="message" placeholder="Tell us what to update" className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2 min-h-[120px]" />
            <button className="btn w-full md:w-auto">Submit claim</button>
          </form>
          {status && <p className="text-slate-300">{status}</p>}
        </section>
      </main>
    </>
  )
}
