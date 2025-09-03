import Link from "next/link"

const Navbar = () => {
  return (
    <header className="relative top-2 z-50 backdrop-blur bg-cyan-500/20 max-w-7xl mb-5 mx-auto rounded-3xl border-gray-200" aria-label="Primary">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="h-14 md:h-16 flex items-center justify-center">
          {/* Centered Logo */}
          <Link href="/" aria-label="Capital Hub - Home" className="inline-flex items-center gap-2 select-none">
            <h1 className="font-extrabold tracking-tight text-balance text-xl md:text-2xl text-gray-900">
              <span className="text-white">DistilInfo</span>
             
            </h1>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar
