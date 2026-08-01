import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allProjects } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Swapnil" },
      { name: "description", content: "Production systems, mobile apps, and DevOps infrastructure — things I've built that real people use." },
      { property: "og:title", content: "Projects — Swapnil" },
      { property: "og:description", content: "Production systems, mobile apps, and DevOps infrastructure." },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">The Workbench</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Projects</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground font-serif">
          Things I've built — backend systems, mobile apps, and DevOps infrastructure. Not portfolio toys: real users, real uptime requirements, real consequences for bugs.
        </p>
      </section>
      <section className="max-w-5xl mx-auto px-6 pb-24 space-y-16">
        {allProjects.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
          >
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-center group">
              {p.cover ? (
                <div className="aspect-[4/3] overflow-hidden bg-muted order-2 md:order-1">
                  <img src={p.cover} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              ) : null}
              <div className="order-1 md:order-2">
                <p className="text-xs uppercase tracking-[0.25em] text-accent mb-3">
                  {p.year} · {p.tech.slice(0, 3).join(" · ")}
                </p>
                <h2 className="font-serif text-4xl leading-tight group-hover:text-accent transition-colors">{p.title}</h2>
                {p.tagline ? <p className="mt-2 font-serif text-lg italic text-accent/80">{p.tagline}</p> : null}
                <p className="mt-4 text-muted-foreground font-serif text-lg">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em]">
                  {p.status ? <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground">{p.status}</span> : null}
                  {p.role ? <span className="px-3 py-1 rounded-full border border-border text-muted-foreground">{p.role}</span> : null}
                  {p.duration ? <span className="px-3 py-1 rounded-full border border-border text-muted-foreground">{p.duration}</span> : null}
                </div>
                {p.metrics && p.metrics.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-8">
                    {p.metrics.slice(0, 3).map((m) => (
                      <div key={m.label}>
                        <p className="font-serif text-2xl text-accent">{m.value}</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                <span className="mt-6 inline-block text-sm underline decoration-accent underline-offset-4">Read the case study →</span>
              </div>
            </Link>
          </motion.article>
        ))}
      </section>
    </Layout>
  );
}