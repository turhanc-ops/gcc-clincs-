
import Head from 'next/head'
import Header from '../../components/Header'
import { getById } from '../../lib/data'
import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import clinics from '../../data/clinics.json'

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = (clinics as any[]).map((c:any) => ({ params: { id: c.id } }))
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const c = getById(String(params?.id))
  return { props: { c } }
}

export default function ClinicPage({ c }: { c: any }) {
  if (!c) return null
  return (
    <>
      <Head><title>{c.name} — AestheticsHub Dubai</title></Head>
      <Header />
      <main className="container py-8 space-y-6">
        <div className="card p-6 space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">{c.name}</h1>
            <div className="flex gap-2">
              {c.sponsored && <span className="badge border-yellow-500/60 text-yellow-300">Sponsored</span>}
              {c.featured && <span className="badge border-emerald-500/60 text-emerald-300">Featured</span>}
            </div>
          </div>
          <div className="text-slate-300">{c.category} · {c.area}, Dubai</div>
          <div className="text-slate-400">⭐ {c.google_rating.toFixed(1)} · {c.open_hours}</div>
          <div className="text-slate-400">{c.address}</div>
          <div className="flex gap-3 pt-3">
            {c.website && <a href={c.website} target="_blank" rel="noopener" className="btn">Visit website</a>}
            <a href={`tel:${c.phone}`} className="btn">Call</a>
          </div>
        </div>
        <div className="card p-6 space-y-3">
          <h3 className="text-xl font-semibold">Own this clinic?</h3>
          <p className="text-slate-300">Claim your listing to update details and upgrade to sponsored placement.</p>
          <Link href={`/claim?id=${c.id}`} className="btn">Claim this page</Link>
        </div>
      </main>
    </>
  )
}
