import Link from "next/link"

export default function NotFound() {
  return (
    <div className="bim">
      <div className="side">
        <div className="side-head">
          <div>
            <h1>404</h1>
            <p className="muted">Not found</p>
          </div>
          <nav aria-label="Error">
            <Link href="/">Back home</Link>
          </nav>
        </div>
        <div className="side-body">
          <p className="desc">The page moved, or it never existed. Both happen.</p>
        </div>
      </div>
    </div>
  )
}
