import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-lg text-center">
        <h1 className="font-serif text-4xl text-white/90">Page not found</h1>
        <p className="mt-4 text-white/60 text-sm leading-relaxed">
          The page you are looking for doesn&apos;t exist.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            aria-label="Go back home"
            className="inline-flex rounded-xl border border-white/18 bg-white/[0.04] px-7 py-3.5 text-white/80 text-[14px] tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-white/[0.07] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}





