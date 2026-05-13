import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/red-acres-logo.jpeg";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Videos", href: "#videos" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "glass shadow-soft" : "bg-transparent"
          }`}
        >
          <Link to="/" className="group flex items-center gap-3">
            <span className="relative inline-flex h-11 w-11 overflow-hidden rounded-full ring-1 ring-gold/40">
              <img src={logo} alt="Red Acres logo" className="h-full w-full object-cover" />
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg font-semibold tracking-tight text-sandalwood-deep">
                red acres<span className="text-gold">.com</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-earth/80">
                Red Sandalwood Farmland
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-sandalwood-deep/80 transition-colors hover:text-sandalwood"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-sandalwood via-gold to-leaf-deep transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[image:var(--gradient-sunrise)] px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-[image:var(--gradient-leaf)] transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">Book Site Visit</span>
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-full p-2 text-sandalwood-deep lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-3xl glass p-4 shadow-soft lg:hidden animate-fade-up">
            <nav className="flex flex-col">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-sandalwood-deep hover:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-[image:var(--gradient-sunrise)] px-4 py-3 text-center text-sm font-semibold text-cream"
              >
                Book Site Visit
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
