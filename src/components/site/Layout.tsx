import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon, Moon, Sparkles } from "lucide-react";
import SearchDialog from "./SearchDialog";

const nav = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Stories" },
  { to: "/notes", label: "Personal Diaries" },
] as const;

export default function Layout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"pink" | "dark">("pink");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as "pink" | "dark") || "pink";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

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

  const toggleTheme = () => {
    const nextTheme = theme === "pink" ? "dark" : "pink";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-background/80 border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-baseline gap-2 group">
            <span className="font-serif text-2xl tracking-tight text-foreground font-bold">
              Swapnil
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Developer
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
                      ? "text-foreground font-medium"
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
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-card text-foreground hover:border-accent transition-all shadow-sm"
              title="Switch theme"
              aria-label="Toggle theme"
            >
              {theme === "pink" ? (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  <span>Pink</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-accent" />
                  <span>Dark</span>
                </>
              )}
            </button>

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
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3 text-sm text-muted-foreground">
          <div>
            <p className="font-serif text-xl text-foreground mb-2 font-bold">
              Swapnil
            </p>
            <p className="max-w-xs">
              Full-stack & mobile developer. Building backend systems that run
              in production — not just in demos.
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] mb-3 text-foreground">
              Explore
            </p>
            <ul className="space-y-1.5">
              <li><Link to="/blog" className="hover:text-foreground">Stories</Link></li>
              <li><Link to="/projects" className="hover:text-foreground">Projects</Link></li>
              <li><Link to="/library" className="hover:text-foreground">Library</Link></li>
              <li><Link to="/notes" className="hover:text-foreground">Personal Diaries</Link></li>
            </ul>
          </div>
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] mb-3 text-foreground">
              More
            </p>
            <ul className="space-y-1.5">
              <li><Link to="/achievements" className="hover:text-foreground">Achievements</Link></li>
              <li><Link to="/certificates" className="hover:text-foreground">Certificates</Link></li>
              <li><Link to="/timeline" className="hover:text-foreground">Timeline</Link></li>
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Swapnil. Built with purpose.</span>
            <span className="font-serif">Backend · DevOps · Production Systems</span>
          </div>
        </div>
      </footer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}