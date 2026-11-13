import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap page-hero nf">
      <span className="tag">404</span>
      <h1 className="h1">This page isn’t here.</h1>
      <p className="lead">It may have moved. Try the home page, or Help.</p>
      <div className="go"><Link className="pill-btn" href="/"><span className="dot" />Home</Link><Link className="ulink" href="/help">Help</Link></div>
    </main>
  )
}
