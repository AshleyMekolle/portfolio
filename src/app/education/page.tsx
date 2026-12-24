import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Education',
  description: 'Computer Engineering at the University of Buea, Software Engineering specialisation, 2022 to 2026, and two awards.',
  alternates: { canonical: '/education' },
}

export default function Education() {
  return (
    <div className="wrap">
      <header className="page-head"><h1>Education</h1></header>
      <div className="stack">
        <section className="box box--dark school" aria-labelledby="school">
          <h2 id="school">University of Buea</h2>
          <p>Computer Engineering, Software Engineering specialisation</p>
          <p>Started in 2022 and finished on 11 December 2026</p>
        </section>
        <div className="two">
          <section className="box" aria-labelledby="kate">
            <h2 id="kate">Kate Kanyi-Tometi Scholarship Fund</h2>
            <p>Two-time awardee</p>
          </section>
          <section className="box" aria-labelledby="pres">
            <h2 id="pres">Presidential Excellency Award</h2>
            <p>Two-time awardee</p>
          </section>
          <section className="card stack" aria-labelledby="capstone">
            <h2 id="capstone">Final year project</h2>
            <p>Noura, a maternal health app that explains its risk results.</p>
            <p className="links"><Link href="/work/noura">Read about Noura</Link></p>
          </section>
          <section className="card stack" aria-labelledby="languages">
            <h2 id="languages">Languages</h2>
            <ul className="tags">
              <li className="tag">English</li>
              <li className="tag">French</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
