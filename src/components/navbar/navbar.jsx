import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Portfolio", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-5 left-0 w-full z-50 px-4">
      <nav
        className="
          relative
          max-w-4xl
          mx-auto
          rounded-full
          border
          border-white/10
          bg-black/40
          backdrop-blur-xl
        "
      >
        <div className="flex items-center justify-between px-6 py-3">

          {/* Logo */}
          <a
            href="#home"
            className="text-xl font-bold tracking-wide"
          >
            Rasi
            <span className="text-gray-400"> Digital</span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="
                    text-gray-300
                    hover:text-white
                    transition
                    duration-300
                    text-sm
                    font-medium
                  "
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <a
            href="#work"
            className="
              hidden
              lg:flex
              items-center
              px-5
              py-2
              rounded-full
              bg-white
              text-black
              text-sm
              font-semibold
              hover:scale-105
              transition
              duration-300
            "
          >
            View Work
          </a>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>

        {/* Mobile + Tablet Dropdown */}
        {menuOpen && (
          <div
            className="
              absolute
              top-16
              right-2
              w-48
              rounded-3xl
              border
              border-white/10
              bg-black/95
              backdrop-blur-xl
              shadow-2xl
              overflow-hidden
              lg:hidden
            "
          >
            <ul className="p-5 space-y-5">

              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="
                      block
                      text-gray-300
                      hover:text-white
                      transition
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}

            </ul>

            <div className="border-t border-white/10 p-4">
              <a
                href="#work"
                onClick={() => setMenuOpen(false)}
                className="
                  block
                  text-center
                  py-3
                  rounded-xl
                  bg-white
                  text-black
                  font-semibold
                "
              >
                View Work
              </a>
            </div>
          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;