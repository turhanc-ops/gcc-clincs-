
import Head from 'next/head'
import Header from '../components/Header'

export default function Add() {
  return (
    <>
      <Head><title>List your clinic — AestheticsHub Dubai</title></Head>
      <Header />
      <main className="container py-8 space-y-6">
        <section className="card p-6 space-y-3">
          <h1 className="text-2xl font-semibold">Add or upgrade your clinic</h1>
          <ol className="list-decimal list-inside text-slate-300 space-y-1">
            <li>Download the CSV template inside <code>data/clinics.csv</code>.</li>
            <li>Email us the filled sheet or use the claim form.</li>
            <li>For immediate Sponsored placement, pay via Stripe and email your receipt.</li>
          </ol>
          <a className="btn w-full md:w-auto" href={process.env.NEXT_PUBLIC_STRIPE_PRICE_URL || '#'} target="_blank" rel="noopener">Upgrade to Sponsored</a>
        </section>
      </main>
    </>
  )
}
