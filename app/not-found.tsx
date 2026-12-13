import Link from "next/link"

export default function NotFound() {
  return (
    <main className="col">
      <div className="cta-block">
        <h1 className="serif" style={{ fontSize: 56, lineHeight: 1 }}>
          404
        </h1>
        <p>The page moved, or it never existed. Both happen.</p>
        <Link href="/" className="pill">
          Back home
        </Link>
      </div>
    </main>
  )
}
