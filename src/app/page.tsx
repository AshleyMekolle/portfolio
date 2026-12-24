import Image from 'next/image'
import Link from 'next/link'
import Art from '@/components/Art'
import { cards } from '@/data/projects'
import { cvs } from '@/data/site'

export default function Home() {
  const featured = cards[0]

  return (
    <div className="wrap">
      <section className="hero" aria-labelledby="hello">
        <div className="hero__text">
          <h1 id="hello">Hi, I’m Ashley</h1>
          <p>
            I’m a software engineer and AI and automation engineer in Kigali. I build AI tools and automations that take
            slow, manual work off people’s plates.
          </p>
          <div className="hero__actions">
            <Link className="pill pill--main" href="/projects">Browse my projects</Link>
            {cvs.map((c) => (
              <a key={c.href} className="pill" href={c.href} download>
                <span className="sr">Download </span>{c.label}
              </a>
            ))}
          </div>
        </div>
        <Image
          className="hero__photo"
          src="/ashley.png"
          alt="Ashley in a black graduation suit with a green hood, sitting on a wooden chair"
          width={559}
          height={1017}
          sizes="(min-width: 760px) 340px, 90vw"
          priority
        />
      </section>

      <div className="stack">
        <div className="two">
          <section className="box" aria-labelledby="about">
            <h2 id="about">A bit about me</h2>
            <p>
              I finished my software engineering degree at the University of Buea in December 2026. I like building things
              that save people time, whether that’s a web app, a mobile app or a workflow that runs on its own.
            </p>
          </section>
          <section className="box box--dark on-dark" aria-labelledby="currently">
            <h2 id="currently">Currently</h2>
            <ul className="dots">
              <li>Figuring out my path as a woman in STEM</li>
              <li>Learning new things</li>
              <li>Thinking about ways to make an impact, especially for women</li>
            </ul>
          </section>
        </div>

        <section className="box" aria-labelledby="away">
          <h2 id="away">Away from the keyboard</h2>
          <p>When I’m not building, you’ll probably find me reading or catching up on Substack. I love a good movie too.</p>
        </section>

        <section className="card featured" aria-labelledby="featured">
          <Art kind={featured.art} />
          <div className="featured__body">
            <h2 id="featured">Featured project</h2>
            <h3>{featured.name}</h3>
            <p>{featured.sentence}</p>
            <p className="links"><Link href="/work/repopilot">Read the RepoPilot case study</Link></p>
          </div>
        </section>
      </div>
    </div>
  )
}
