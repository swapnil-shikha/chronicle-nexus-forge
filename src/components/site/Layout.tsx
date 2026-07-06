import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon } from "lucide-react";
import SearchDialog from "./SearchDialog";

const nav = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Essays" },
  { to: "/projects", label: "Projects" },
  { to: "/library", label: "Library" },
  { to: "/notes", label: "Notes" },
  { to: "/gallery", label: "Gallery" },
  { to: "/timeline", label: "Timeline" },
  { to: "/about", label: "About" },
] as const;

export default function Layout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-background/80 border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-baseline gap-2 group">
            <span className="font-serif text-2xl italic tracking-tight text-foreground">
              Atelier
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Est. MMXXVI
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm tracking-wide transition-colors relative ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors border border-border rounded-full px-3 py-1.5"
            aria-label="Open search"
          >
            <SearchIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline text-[10px] font-mono px-1.5 py-0.5 border border-border rounded">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3 text-sm text-muted-foreground">
          <div>
            <p className="font-serif text-xl italic text-foreground mb-2">
              Atelier
            </p>
            <p className="max-w-xs">
              A quiet corner of the internet. Essays, projects, and a library —
              made by hand, kept in plain text.
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] mb-3 text-foreground">
              Wander
            </p>
            <ul className="space-y-1.5">
              <li><Link to="/blog" className="hover:text-foreground">Essays</Link></li>
              <li><Link to="/projects" className="hover:text-foreground">Projects</Link></li>
              <li><Link to="/library" className="hover:text-foreground">Library</Link></li>
              <li><Link to="/notes" className="hover:text-foreground">Field notes</Link></li>
            </ul>
          </div>
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] mb-3 text-foreground">
              Elsewhere
            </p>
            <ul className="space-y-1.5">
              <li><Link to="/achievements" className="hover:text-foreground">Milestones</Link></li>
              <li><Link to="/certificates" className="hover:text-foreground">Certificates</Link></li>
              <li><Link to="/timeline" className="hover:text-foreground">Timeline</Link></li>
              <li><Link to="/gallery" className="hover:text-foreground">Gallery</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Atelier. Made slowly.</span>
            <span className="font-serif italic">Kept in plain text.</span>
          </div>
        </div>
      </footer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}