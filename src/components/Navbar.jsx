import { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { navLinks } from "../data/data";
import useActiveSection from "../hooks/useActiveSection";
import { useTheme } from "../context/ThemeContext"


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(navLinks.map((l) => l.id));

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="text-2xl font-bold tracking-tight text-text-primary"
        >
          A<span className="text-primary">.</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-text-secondary md:flex">
          {navLinks.map((link) => (
            <li key={link.id} className="relative">
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`transition-colors hover:text-text-primary ${
                  activeId === link.id ? "text-primary" : ""
                }`}
              >
                {link.label}
              </a>
              {activeId === link.id && (
                <span className="absolute -bottom-[17px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="hidden h-9 w-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-surface hover:text-text-primary sm:flex"
          >
            {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:bg-surface hover:text-text-primary md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="flex flex-col gap-1 border-t border-border bg-bg px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeId === link.id
                    ? "bg-primary/10 text-primary"
                    : "text-text-secondary hover:bg-surface hover:text-text-primary"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
