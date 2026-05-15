import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold">
              D
            </div>
            <span className="text-xl font-bold gradient-text">Digital Experts</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition">Services</Link>
            <Link href="/team" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition">Team</Link>
            <Link href="/case-studies" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition">Case Studies</Link>
            <Link href="/testimonials" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition">Testimonials</Link>
          </nav>
          <Link href="/services" className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}