import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allBooks, type Book } from "@/lib/content";
import { Star, X } from "lucide-react";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "The Library — Atelier" },
      { name: "description", content: "A private library, kept in public. Notes, quotes, and takeaways from the books that shaped me." },
      { property: "og:title", content: "The Library — Atelier" },
      { property: "og:description", content: "A private library, kept in public." },
    ],
  }),
  component: Library,
});

function statusLabel(s: Book["status"]) {
  return s === "finished" ? "Finished" : s === "reading" ? "Currently reading" : "To read";
}

function Library() {
  const [open, setOpen] = useState<Book | null>(null);
  const [filter, setFilter] = useState<Book["status"] | "all">("all");
  const books = filter === "all" ? allBooks : allBooks.filter((b) => b.status === filter);

  return (
    <Layout>
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-8">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">The Library</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">A shelf, kept in public</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground font-serif">
          The books that shaped a year, a project, or a way of thinking. Every card opens into a short set of notes, quotes, and takeaways.
        </p>
        <div className="mt-8 flex gap-2 flex-wrap">
          {(["all", "reading", "finished", "to-read"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs uppercase tracking-[0.18em] px-3 py-1.5 border transition ${
                filter === f ? "border-accent text-accent" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >{f === "all" ? "All" : statusLabel(f)}</button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {books.map((b, i) => (
            <motion.button
              key={b.slug}
              id={b.slug}
              onClick={() => setOpen(b)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className="group text-left"
            >
              <div className="aspect-[2/3] bg-muted overflow-hidden shadow-[0_20px_40px_-20px_oklch(0.2_0.02_40/0.35)] group-hover:shadow-[0_30px_60px_-25px_oklch(0.2_0.02_40/0.45)] transition-shadow">
                <img src={b.cover} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="mt-3 font-serif text-lg leading-tight group-hover:text-accent transition-colors">{b.title}</p>
              <p className="text-sm text-muted-foreground italic">{b.author}</p>
              <div className="mt-1 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3 w-3 ${i < b.rating ? "fill-accent text-accent" : "text-muted"}`} />
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          >
            <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setOpen(null)} />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card border border-border shadow-2xl"
            >
              <button onClick={() => setOpen(null)} className="absolute top-4 right-4 p-2 hover:bg-muted rounded"><X className="h-4 w-4" /></button>
              <div className="grid md:grid-cols-[200px_1fr] gap-8 p-8">
                <img src={open.cover} alt={open.title} className="w-full aspect-[2/3] object-cover shadow-lg" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-accent mb-2">{statusLabel(open.status)}</p>
                  <h2 className="font-serif text-3xl leading-tight">{open.title}</h2>
                  <p className="text-muted-foreground italic mt-1">{open.author}</p>
                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < open.rating ? "fill-accent text-accent" : "text-muted"}`} />
                    ))}
                  </div>
                  {(open.started || open.finished) ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {open.started ? `Started ${open.started}` : ""}
                      {open.started && open.finished ? " · " : ""}
                      {open.finished ? `Finished ${open.finished}` : ""}
                    </p>
                  ) : null}
                  <p className="mt-6 font-serif text-lg text-foreground">{open.summary}</p>
                </div>
              </div>
              <div className="px-8 pb-8 space-y-8">
                {open.takeaways.length > 0 ? (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">Takeaways</p>
                    <ul className="space-y-2 font-serif text-lg">
                      {open.takeaways.map((t) => <li key={t} className="flex gap-3"><span className="text-accent">§</span>{t}</li>)}
                    </ul>
                  </div>
                ) : null}
                {open.quotes.length > 0 ? (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">Quotes</p>
                    <div className="space-y-4">
                      {open.quotes.map((q) => (
                        <blockquote key={q} className="border-l-2 border-accent pl-4 italic font-serif text-lg text-muted-foreground">
                          "{q}"
                        </blockquote>
                      ))}
                    </div>
                  </div>
                ) : null}
                {open.notes ? (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">Notes</p>
                    <p className="font-serif text-lg italic text-muted-foreground">{open.notes}</p>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Layout>
  );
}