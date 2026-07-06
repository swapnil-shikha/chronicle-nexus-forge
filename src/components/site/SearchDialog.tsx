import { useEffect, useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { searchIndex, type SearchDoc } from "@/lib/content";
import { Search as SearchIcon, X } from "lucide-react";

const kindLabel: Record<SearchDoc["kind"], string> = {
  blog: "Essay",
  project: "Project",
  book: "Book",
  note: "Note",
  achievement: "Milestone",
};

export default function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(searchIndex, {
        keys: [
          { name: "title", weight: 0.5 },
          { name: "excerpt", weight: 0.25 },
          { name: "tags", weight: 0.15 },
          { name: "body", weight: 0.1 },
        ],
        threshold: 0.35,
        includeScore: true,
        minMatchCharLength: 2,
      }),
    [],
  );

  const results = useMemo(() => {
    if (!query.trim()) return searchIndex.slice(0, 8);
    return fuse.search(query).slice(0, 12).map((r) => r.item);
  }, [query, fuse]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
        >
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-2xl bg-card border border-border rounded-lg shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <SearchIcon className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays, projects, books, notes…"
                className="flex-1 bg-transparent outline-none text-base font-serif placeholder:text-muted-foreground/60"
              />
              <button
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <li className="px-5 py-8 text-center text-sm text-muted-foreground italic font-serif">
                  Nothing found — try a different word.
                </li>
              ) : (
                results.map((doc) => (
                  <li key={doc.id}>
                    <Link
                      to={doc.url}
                      onClick={onClose}
                      className="block px-5 py-3 hover:bg-muted transition-colors border-b border-border/50 last:border-b-0"
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-accent">
                          {kindLabel[doc.kind]}
                        </span>
                      </div>
                      <p className="font-serif text-lg leading-tight text-foreground">
                        {doc.title}
                      </p>
                      {doc.excerpt ? (
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                          {doc.excerpt}
                        </p>
                      ) : null}
                    </Link>
                  </li>
                ))
              )}
            </ul>
            <div className="px-5 py-2.5 border-t border-border text-[11px] text-muted-foreground flex items-center justify-between">
              <span>{results.length} result{results.length === 1 ? "" : "s"}</span>
              <span>Press <kbd className="font-mono">esc</kbd> to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}