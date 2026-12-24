import type { Metadata } from 'next'
import Link from 'next/link'
import Art from '@/components/Art'
import { cards } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'RepoPilot, Mboko Assistant, Noura, Order Management and Dispatch: what each one does, with code and demos.',
  alternates: { canonical: '/projects' },
}

export default function Projects() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Projects</h1>
        <p>Things I’ve built, with the code or a demo where there is one.</p>
      </header>
      <ul className="grid">
        {cards.map((c) => (
          <li key={c.name} className="card project">
            <Art kind={c.art} />
            <h2>{c.name}</h2>
            <span className="status">{c.status}</span>
            <p>{c.sentence}</p>
            <p className="links">
              {c.links.map((l) =>
                l.href.startsWith('/') ? (
                  <Link key={l.href} href={l.href}>{l.label}<span className="sr"> for {c.name}</span></Link>
                ) : (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}<span className="sr"> for {c.name} (opens in a new tab)</span>
                  </a>
                )
              )}
            </p>
          </li>
        ))}
      </ul>
      <p className="center"><Link className="pill" href="/archive">See older projects</Link></p>
    </div>
  )
}
