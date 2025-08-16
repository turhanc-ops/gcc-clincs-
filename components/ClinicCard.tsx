
import Link from 'next/link'
import type { Clinic } from '../lib/data'

export default function ClinicCard({ c }: { c: Clinic }) {
  return (
    <div className="card p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          <Link href={`/clinics/${c.id}`} className="no-underline hover:underline">{c.name}</Link>
        </h3>
        <div className="flex items-center gap-2">
          {c.sponsored && <span className="badge border-yellow-500/60 text-yellow-300">Sponsored</span>}
          {c.featured && <span className="badge border-emerald-500/60 text-emerald-300">Featured</span>}
        </div>
      </div>
      <div className="text-sm text-slate-300">{c.category} · {c.area}</div>
      <div className="text-sm text-slate-400">⭐ {c.google_rating.toFixed(1)} · {c.open_hours}</div>
      <div className="text-sm text-slate-400 truncate">{c.address}</div>
      <div className="flex gap-3 pt-2">
        {c.website && <a href={c.website} target="_blank" rel="noopener" className="btn">Website</a>}
        <Link href={`/clinics/${c.id}`} className="btn">View</Link>
      </div>
    </div>
  )
}
