import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allTimeline, formatDate } from "@/lib/content";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Timeline — Swapnil" },
      { name: "description", content: "From B.Tech to production — projects shipped, milestones hit, and the journey so far." },
      { property: "og:title", content: "Timeline — Swapnil" },
      { property: "og:description", content: "From B.Tech to production — the journey so far." },
    ],
  }),
  component: Timeline,
});

const typeAccent: Record<string, string> = {
  milestone: "text-accent",
  work: "text-foreground",
  study: "text-foreground",
  life: "text-accent",
  project: "text-foreground",
};

function Timeline() {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">Chronology</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">A quiet timeline</h1>
        <p className="mt-6 text-lg text-muted-foreground font-serif">
          The moments worth marking, in the order they happened.
        </p>
      </section>
      <section className="max-w-3xl mx-auto px-6 pb-24 relative">
        <div className="absolute left-24 top-0 bottom-0 w-px bg-border" />
        <ul className="space-y-12">
          {allTimeline.map((e, i) => (
            <motion.li
              key={`${e.year}-${e.title}`}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="grid grid-cols-[6rem_1fr] gap-6 relative"
            >
              <div className="text-right">
                <p className="font-serif text-2xl text-foreground">{e.year}</p>
                {e.date ? <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{formatDate(e.date)}</p> : null}
              </div>
              <div className="relative pl-8">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-background" />
                <p className={`text-[10px] uppercase tracking-[0.25em] mb-1 ${typeAccent[e.type] ?? "text-muted-foreground"}`}>{e.type}</p>
                <h2 className="font-serif text-2xl leading-tight">{e.title}</h2>
                <p className="mt-2 text-muted-foreground font-serif">{e.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}