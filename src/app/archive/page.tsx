import type { Metadata } from 'next'
import Link from 'next/link'
import { archive, mlProjects, olderCases, type Compact } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Older projects',
  description: 'Earlier case studies, small machine learning projects and exercises.',
  alternates: { canonical: '/archive' },
}

function Entry({ p }: { p: Compact }) {
  return (
    <li className="card">
      <h3>{p.name}</h3>
      <span className="status">{p.status}</span>
      <p>{p.blurb}</p>
      {p.note && <p className="small">{p.note}</p>}
      <p className="small">{p.tech.join(', ')}</p>
      <p className="links">
        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Code<span className="sr"> for {p.name} (opens in a new tab)</span></a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr"> of {p.name} (opens in a new tab)</span></a>}
      </p>
    </li>
  )
}

export default function Archive() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Older projects</h1>
        <p>Earlier work, small experiments and exercises. Each one is described by what its code actually does.</p>
      </header>

      <h2 className="section-title">Case studies</h2>
      <ul className="rows">
        {olderCases.map((c) => (
          <li key={c.slug} className="card">
            <h3>{c.name}</h3>
            <span className="status">{c.status}</span>
            <p>{c.tagline}</p>
            <p className="links"><Link href={`/work/${c.slug}`}>Case study<span className="sr"> for {c.name}</span></Link></p>
          </li>
        ))}
      </ul>

      <h2 className="section-title">Machine learning</h2>
      <ul className="rows">{mlProjects.map((p) => <Entry key={p.name} p={p} />)}</ul>

      <h2 className="section-title">Exercises and courses</h2>
      <ul className="rows">{archive.map((p) => <Entry key={p.name} p={p} />)}</ul>
    </div>
  )
}
