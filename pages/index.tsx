
import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'
import ClinicCard from '../components/ClinicCard'
import { allClinics, categories } from '../lib/data'

export default function Home() {
  const featured = allClinics.filter(c => c.featured).slice(0,6)
  return (
    <>
      <Head>
        <title>AestheticsHub Dubai — Find Aesthetic Clinics</title>
        <meta name="description" content="Dubai aesthetic clinics directory. Botox, fillers, laser hair removal, cosmetic dentistry, hair transplant, and more." />
      </Head>
      <Header />
      <main className="container py-8 space-y-10">
        <section className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Find the right aesthetic clinic in Dubai</h1>
          <p className="text-slate-300">Botox, fillers, lasers, cosmetic dentistry, hair transplant & more.</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/clinics" className="btn">Browse Clinics</Link>
            <Link href="/add" className="btn">List your clinic</Link>
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Top categories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <Link key={cat} href={`/clinics?category=${encodeURIComponent(cat)}`} className="badge hover:bg-slate-800">{cat}</Link>
            ))}
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Featured clinics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map(c => <ClinicCard key={c.id} c={c} />)}
          </div>
        </section>
        <section className="card p-6 space-y-3">
          <h3 className="text-xl font-semibold">Monetization</h3>
          <p className="text-slate-300">Offer premium “Sponsored” placement. Replace the Stripe link below and you can charge today.</p>
          <a className="btn w-full md:w-auto" href={process.env.NEXT_PUBLIC_STRIPE_PRICE_URL || '#'} target="_blank" rel="noopener">Upgrade to Sponsored</a>
          <p className="text-slate-400 text-sm">Set <code>sponsored=true</code> in <code>data/clinics.csv</code> and redeploy (MVP).</p>
        </section>
      </main>
      <footer className="container py-10 text-center text-slate-400">© {new Date().getFullYear()} AestheticsHub Dubai</footer>
    </>
  )
}
