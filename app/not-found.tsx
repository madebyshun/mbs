import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col gap-5 p-8">
      <div>
        <p className="font-medium">404</p>
        <p className="text-black/30 font-medium tracking-[0.02em]">Not found</p>
      </div>
      <p className="text-[13px] text-black/55 max-w-sm">
        The page moved, or it never existed. Both happen.
      </p>
      <Link href="/" className="text-sm text-black/30 hover:text-black transition-colors">
        Back home
      </Link>
    </div>
  )
}
