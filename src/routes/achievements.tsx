import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allAchievements, formatDate } from "@/lib/content";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Swapnil" },
      { name: "description", content: "Production systems deployed, apps shipped, races won, and a strong GPA to back it up." },
      { property: "og:title", content: "Achievements — Swapnil" },
      { property: "og:description", content: "Production systems deployed, apps shipped, and real milestones." },
    ],
  }),
  component: Achievements,
});

function Achievements() {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">Milestones</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Marks along the way</h1>
      </section>
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <ul className="divide-y divide-border">
          {allAchievements.map((a, i) => (
            <motion.li
              key={`${a.date}-${a.title}`}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="py-8"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-accent mb-1">{a.category} · {formatDate(a.date)}</p>
              <h2 className="font-serif text-2xl">{a.title}</h2>
              <p className="mt-2 text-muted-foreground font-serif">{a.description}</p>
            </motion.li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}