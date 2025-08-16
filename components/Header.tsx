
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="border-b border-slate-800/80 sticky top-0 z-40 backdrop-blur bg-slate-950/40">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <Image src="/logo.svg" alt="AestheticsHub Dubai" width={180} height={32} />
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/clinics" className="no-underline text-slate-200 hover:text-white">Browse</Link>
          <Link href="/add" className="btn">List your clinic</Link>
        </nav>
      </div>
    </header>
  )
}
