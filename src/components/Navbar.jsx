import { useEffect, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { NAV_LINKS, PROFILE } from "../constants";

// Lesson: a custom hook keeps theme logic out of the layout code.
const useTheme = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
};

const Navbar = () => {
  const [dark, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-line bg-paper/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-site items-center justify-between px-6 lg:px-10" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          Chitra<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="label transition hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition hover:text-ink"
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a href="#contact" className="hidden rounded-md border border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition hover:bg-ink hover:text-paper sm:inline-block">
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-md border border-line md:hidden"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-line px-6 py-4 md:hidden">
          {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block py-2 font-display text-2xl font-semibold">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="label block py-2">
              Download resume ↗
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
