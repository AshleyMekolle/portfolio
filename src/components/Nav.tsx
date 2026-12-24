'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/data/site'

export default function Nav() {
  const path = usePathname()
  // Case studies and the archive belong to Projects.
  const current = /^\/(work|archive)/.test(path) ? '/projects' : path

  return (
    <header className="nav">
      <nav aria-label="Main" className="wrap">
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <Link className="pill" href={n.href} aria-current={current === n.href ? 'page' : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
