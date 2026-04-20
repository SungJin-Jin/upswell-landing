const links = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "SMS Terms", href: "#" },
  { label: "Receipt Rewards Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xl font-black text-white">upswell</span>
            <span className="text-xs text-gray-500 ml-1.5 uppercase tracking-widest">
              play
            </span>
            <p className="text-sm text-gray-500 mt-1">
              Powered by{" "}
              <a
                href="https://bobidi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Bobidi
              </a>
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Bobidi Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
