import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Diagram from '@/components/Diagram'
import { caseStudies, getCase, type Evidence } from '@/data/projects'

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCase(params.slug)
  if (!c) return {}
  return { title: `${c.name}: case study`, description: c.tagline, alternates: { canonical: `/work/${c.slug}` } }
}

function Proof({ e }: { e: Evidence }) {
  if (e.type === 'image') {
    return (
      <figure className="shot shot--small">
        <Image src={e.src} alt={e.alt} width={e.w} height={e.h} sizes="(min-width: 1040px) 976px, 100vw" />
        <figcaption className="small">{e.caption}</figcaption>
      </figure>
    )
  }
  return (
    <figure>
      <figcaption className="title">{e.title}</figcaption>
      <div className="tablewrap">
        <table className="table">
          <thead><tr>{e.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {e.rows.map(([measure, result]) => (
              <tr key={measure}><th scope="row">{measure}</th><td>{result}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug)
  if (!c) notFound()
  const next = caseStudies[(caseStudies.findIndex((x) => x.slug === c.slug) + 1) % caseStudies.length]

  return (
    <article className="wrap case">
      <header className="case__head">
        <p className="links"><Link href="/projects">Back to projects</Link></p>
        <h1>{c.name}</h1>
        <p>{c.tagline}</p>
        <span className="status">{c.status}</span>
        <ul className="tags">{c.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        <ul className="buttons">
          {c.links.map((l) => (
            <li key={l.href}>
              <a className="pill" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}<span className="sr"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      {c.shot && (
        <div className="shot">
          <Image src={c.shot.src} alt={c.shot.alt} width={1200} height={675} sizes="(min-width: 1040px) 976px, 100vw" priority />
        </div>
      )}

      <div className="two">
        <section className="box" aria-labelledby="problem">
          <h2 id="problem">The problem</h2>
          <p>{c.problem}</p>
        </section>
        <section className="card" aria-labelledby="built">
          <h2 id="built">What I built</h2>
          <ul className="dots">{c.built.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      <section aria-labelledby="architecture">
        <h2 id="architecture">How it fits together</h2>
        <Diagram nodes={c.architecture.nodes} edges={c.architecture.edges} title={`${c.name} architecture`} caption={c.architecture.caption} />
      </section>

      <section aria-labelledby="choices">
        <h2 id="choices">Choices I made</h2>
        <ul className="items">
          {c.decisions.map((d) => (
            <li key={d.title} className="card"><h3>{d.title}</h3><p>{d.body}</p></li>
          ))}
        </ul>
      </section>

      {c.proof.length > 0 && (
        <section aria-labelledby="proof">
          <h2 id="proof">Proof</h2>
          {c.proof.map((e, i) => <Proof key={i} e={e} />)}
        </section>
      )}

      <section className="box box--dark on-dark" aria-labelledby="next">
        <h2 id="next">What’s next</h2>
        <ul className="dots">{c.next.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <p className="center">
        <Link className="pill pill--main" href={`/work/${next.slug}`}>Next: {next.name}</Link>
      </p>
    </article>
  )
}
