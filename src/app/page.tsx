import Image from 'next/image'
import Link from 'next/link'
import { cards } from '@/data/projects'
import { cvs } from '@/data/site'

const whatIDo = [
  {
    title: 'Software engineering',
    text: 'Web and mobile apps, from the database to the screen.',
    tools: ['Python', 'TypeScript', 'React', 'Django', 'React Native', 'Flutter'],
  },
  {
    title: 'AI and automation',
    text: 'Language models and workflows that take care of repetitive work.',
    tools: ['LangChain', 'LangGraph', 'LangSmith', 'n8n', 'Make', 'Zapier'],
  },
]

const hobbies = [
  { name: 'Reading', icon: 'M12 6c-2-1.6-5-2-9-1v14c4-1 7-.6 9 1 2-1.6 5-2 9-1V5c-4-1-7-.6-9 1zm0 0v14' },
  { name: 'Substack', icon: 'M5 4h14M5 8h14M5 12h14v8l-7-4-7 4z' },
  { name: 'Movies', icon: 'M4 10h16v10H4zM4 10l-.8-4 15.6-3 .8 4zM8 5l3 3.600M13 4l3 3.6' },
]

export default function Home() {
  const featured = cards.find((c) => c.name === 'Dispatch')!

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
        <p className="statement">
          I am <strong>Engineer Mekolle Ashley</strong>, an upcoming powerful woman in STEM and in the world at large.
        </p>

        <div className="two">
          {whatIDo.map((w) => (
            <section key={w.title} className="card stack">
              <h2>{w.title}</h2>
              <p>{w.text}</p>
              <ul className="tags">{w.tools.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            </section>
          ))}
        </div>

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

        <section className="box away" aria-labelledby="away">
          <div>
            <h2 id="away">Away from the keyboard</h2>
            <p>When I’m not building, you’ll probably find me reading or catching up on Substack. I love a good movie too.</p>
          </div>
          <ul className="hobbies">
            {hobbies.map((h) => (
              <li key={h.name}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={h.icon} /></svg>
                {h.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="card featured" aria-labelledby="featured">
          <Image className="thumb" src={featured.shot.src} alt={featured.shot.alt} width={1200} height={675} sizes="(min-width: 700px) 470px, 100vw" />
          <div className="featured__body">
            <h2 id="featured">Featured project</h2>
            <h3>{featured.name}</h3>
            <p>{featured.sentence}</p>
            <p className="links">
              {featured.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}<span className="sr"> for {featured.name} (opens in a new tab)</span>
                </a>
              ))}
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
