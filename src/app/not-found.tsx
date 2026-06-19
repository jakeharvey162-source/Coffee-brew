import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1a0a00] flex items-center justify-center text-center px-4">
      <div>
        <p className="text-[#c8a96e] text-8xl font-bold font-serif mb-4">404</p>
        <h1 className="text-3xl font-bold text-white font-serif mb-3">Page Not Found</h1>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for seems to have wandered off. Perhaps it&apos;s enjoying a coffee somewhere.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="px-8 py-3 bg-[#c8a96e] text-[#0d0700] rounded-lg font-bold hover:bg-[#b8995e] transition-colors">
            Back to Home
          </Link>
          <Link href="/menu" className="px-8 py-3 border border-[#c8a96e]/30 text-[#c8a96e] rounded-lg font-bold hover:border-[#c8a96e] transition-colors">
            View Menu
          </Link>
        </div>
      </div>
    </div>
  )
}
