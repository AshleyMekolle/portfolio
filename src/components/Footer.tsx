import { site } from '@/data/site'

export default function Footer() {
  return (
    <footer className="foot on-dark">
      <div className="wrap foot__inner">
        <h2>Thanks for stopping by!</h2>
        <ul className="links">
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr"> (opens in a new tab)</span></a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr"> (opens in a new tab)</span></a></li>
        </ul>
      </div>
    </footer>
  )
}
