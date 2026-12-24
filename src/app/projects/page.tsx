import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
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
        <p>Real screenshots of things I’ve built, with the code or a demo for each.</p>
      </header>
      <ul className="grid">
        {cards.map((c) => (
          <li key={c.name} className="card project">
            <Image className="thumb" src={c.shot.src} alt={c.shot.alt} width={1200} height={675} sizes="(min-width: 700px) 470px, 100vw" />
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
        <li className="card older">
          <h2>More from before</h2>
          <p>Smaller projects, experiments and exercises.</p>
          <Link className="pill pill--main" href="/archive">See older projects</Link>
        </li>
      </ul>
    </div>
  )
}
