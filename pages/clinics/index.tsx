
import Head from 'next/head'
import Header from '../../components/Header'
import ClinicCard from '../../components/ClinicCard'
import { allClinics, filterClinics, categories, areas } from '../../lib/data'
import { useRouter } from 'next/router'
import { useMemo } from 'react'

export default function Clinics() {
  const router = useRouter()
  const q = String(router.query.q || '')
  const category = String(router.query.category || '')
  const area = String(router.query.area || '')
  const results = useMemo(() => filterClinics(q, category, area), [q, category, area])

  return (
    <>
      <Head><title>Browse Aesthetic Clinics — AestheticsHub Dubai</title></Head>
      <Header />
      <main className="container py-8 space-y-6">
        <div className="card p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input defaultValue={q} placeholder="Search..." className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2"
            onKeyDown={(e) => { if (e.key === 'Enter') router.push(`/clinics?q=${encodeURIComponent((e.target as HTMLInputElement).value)}&category=${encodeURIComponent(category)}&area=${encodeURIComponent(area)}`) }} />
          <select value={category} onChange={(e)=>router.push(`/clinics?q=${encodeURIComponent(q)}&category=${encodeURIComponent(e.target.value)}&area=${encodeURIComponent(area)}`)} className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2">
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={area} onChange={(e)=>router.push(`/clinics?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}&area=${encodeURIComponent(e.target.value)}`)} className="rounded-xl bg-slate-900/40 border border-slate-700 px-3 py-2">
            <option value="">All Areas</option>
            {areas.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <button className="btn" onClick={()=>router.push(`/clinics?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}&area=${encodeURIComponent(area)}`)}>Search</button>
        </div>
        <div className="text-slate-300">{results.length} results</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map(c => <ClinicCard key={c.id} c={c} />)}
        </div>
      </main>
    </>
  )
}
