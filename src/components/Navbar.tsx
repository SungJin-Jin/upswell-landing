export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight text-[#FF6B2C]">
            upswell
          </span>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-1">
            play
          </span>
        </a>

        <a
          href="#download"
          className="bg-[#FF6B2C] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#e5571e] transition-colors"
        >
          Download App
        </a>
      </nav>
    </header>
  );
}
