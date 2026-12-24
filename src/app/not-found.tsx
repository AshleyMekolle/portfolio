import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>This page isn’t here</h1>
        <p>It may have moved, or the link may have a typo.</p>
        <Link className="pill pill--main" href="/">Go home</Link>
      </header>
    </div>
  )
}
