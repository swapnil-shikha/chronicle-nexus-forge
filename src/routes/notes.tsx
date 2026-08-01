import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allNotes, formatDate } from "@/lib/content";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Personal Diaries — Swapnil" },
      { name: "description", content: "What I'm building, what broke, and what I'm reading in between." },
      { property: "og:title", content: "Personal Diaries — Swapnil" },
      { property: "og:description", content: "What I'm building, what broke, and what I'm reading in between." },
    ],
  }),
  component: NotesIndex,
});

function NotesIndex() {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">Field Notes</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Small ideas, quickly caught</h1>
        <p className="mt-6 text-lg text-muted-foreground font-serif">
          Short notes — a paragraph, a line, a stray observation.
        </p>
      </section>
      <section className="max-w-3xl mx-auto px-6 pb-24 grid gap-6 md:grid-cols-2">
        {allNotes.map((n, i) => (
          <motion.div
            key={n.slug}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
          >
            <Link
              to="/notes/$slug"
              params={{ slug: n.slug }}
              className="block p-6 border border-border hover:border-accent transition-colors bg-card h-full"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">{formatDate(n.date)}</p>
              <h2 className="font-serif text-2xl leading-tight">{n.title}</h2>
              {n.excerpt ? <p className="mt-3 text-muted-foreground font-serif italic">{n.excerpt}</p> : null}
            </Link>
          </motion.div>
        ))}
      </section>
    </Layout>
  );
}