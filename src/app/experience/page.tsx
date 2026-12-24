import type { Metadata } from 'next'
import { experience, tools } from '@/data/site'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Roles at Nexora Dynamics, Teksynapse.AI, HNG Tech and Camsol Technologies, and the tools I use.',
  alternates: { canonical: '/experience' },
}

export default function Experience() {
  return (
    <div className="wrap">
      <header className="page-head"><h1>Experience</h1></header>
      <div className="stack">
        <ol className="stack roles">
          {experience.map((e) => (
            <li key={e.company} className="card role">
              <div className="role__top">
                <h2>{e.company}</h2>
                <p className="small">{e.dates}</p>
              </div>
              <h3>{e.role}</h3>
              <p>{e.line}</p>
              <ul className="tags">{e.stack.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            </li>
          ))}
        </ol>
        <section className="box" aria-labelledby="tools">
          <h2 id="tools">Tools I use</h2>
          <ul className="tags">
            {tools.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        </section>
      </div>
    </div>
  )
}
