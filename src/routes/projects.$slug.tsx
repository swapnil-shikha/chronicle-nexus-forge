import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import { getProject, type ProjectLink, type ProjectScreenshot } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

function normalizeShots(shots?: (string | ProjectScreenshot)[]): ProjectScreenshot[] {
  return (shots ?? []).map((s) => (typeof s === "string" ? { src: s } : s));
}

function Gallery({ shots, title }: { shots: ProjectScreenshot[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = (d: number) =>
    setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length));
  return (
    <div>
      <h2 className="font-serif text-2xl mb-6">Gallery</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {shots.map((s, i) => (
          <motion.button
            key={s.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (i % 2) * 0.06 }}
            className={`group relative overflow-hidden rounded-2xl bg-muted text-left ${i % 3 === 0 ? "sm:col-span-2" : ""}`}
          >
            <img
              src={s.src}
              alt={s.caption ?? `${title} screenshot ${i + 1}`}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}
            />
            {s.caption ? (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-4 py-3 text-xs text-foreground">
                {s.caption}
              </span>
            ) : null}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-border hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-4 p-2 rounded-full border border-border hover:bg-muted"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-4 p-2 rounded-full border border-border hover:bg-muted"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img src={shots[open].src} alt={shots[open].caption ?? title} className="w-full rounded-2xl object-contain max-h-[75vh]" />
              <figcaption className="mt-4 text-center text-sm text-muted-foreground">
                {shots[open].caption ?? `${open + 1} / ${shots.length}`}
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function LinksBlock({ links }: { links: ProjectLink[] }) {
  return (
    <div>
      <h2 className="font-serif text-2xl mb-6">Links</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {links.map((l) => (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 hover:border-accent hover:bg-secondary/50 transition-colors"
          >
            <span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{l.kind ?? "link"}</span>
              <span className="block font-serif text-lg">{l.label}</span>
            </span>
            <ExternalLink className="h-4 w-4 text-accent shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ))}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable — Atelier" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Atelier` },
        { name: "description", content: project.summary },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.summary },
        ...(project.cover ? [{ property: "og:image", content: project.cover }] : []),
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function NotFound() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-4xl mb-4">Project not found.</h1>
        <Link to="/projects" className="underline decoration-accent">Back to projects</Link>
      </div>
    </Layout>
  );
}

function ErrorView({ reset }: { error: Error; reset: () => void }) {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-3xl mb-4">Something went wrong.</h1>
        <button onClick={reset} className="underline decoration-accent">Try again</button>
      </div>
    </Layout>
  );
}

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const shots = normalizeShots(p.screenshots);
  const links: ProjectLink[] =
    p.links && p.links.length > 0
      ? p.links
      : [
          ...(p.live ? [{ label: "Visit live site", url: p.live, kind: "live" as const }] : []),
          ...(p.github ? [{ label: "Source on GitHub", url: p.github, kind: "code" as const }] : []),
        ];
  return (
    <Layout>
      <section className="relative">
        {p.cover ? (
          <div className="absolute inset-0 -z-10">
            <img src={p.cover} alt="" className="w-full h-full object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
          </div>
        ) : null}
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
          <Link to="/projects" className="text-xs uppercase tracking-[0.3em] text-accent">← Projects</Link>
          {p.status ? (
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.25em]">
              <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground">{p.status}</span>
              {p.category ? <span className="px-3 py-1 rounded-full border border-border text-muted-foreground">{p.category}</span> : null}
            </div>
          ) : null}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 font-serif text-5xl md:text-6xl leading-tight tracking-tight"
          >{p.title}</motion.h1>
          {p.tagline ? <p className="mt-3 font-serif text-2xl text-accent italic">{p.tagline}</p> : null}
          <p className="mt-6 text-xl text-muted-foreground font-serif max-w-2xl">{p.summary}</p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            {p.live ? (
              <a href={p.live} target="_blank" rel="noreferrer" className="px-5 py-2.5 bg-foreground text-background hover:bg-foreground/85 transition-colors">Visit live →</a>
            ) : null}
            {p.github ? (
              <a href={p.github} target="_blank" rel="noreferrer" className="px-5 py-2.5 border border-border hover:bg-muted transition-colors">Source on GitHub</a>
            ) : null}
          </div>
        </div>
      </section>
      {p.cover ? (
        <section className="max-w-5xl mx-auto px-6 mb-16">
          <img src={p.cover} alt={p.title} className="w-full aspect-[16/9] object-cover" />
        </section>
      ) : null}
      {p.metrics && p.metrics.length > 0 ? (
        <section className="max-w-5xl mx-auto px-6 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-2xl overflow-hidden">
            {p.metrics.map((m: { label: string; value: string }) => (
              <div key={m.label} className="bg-card px-6 py-8 text-center">
                <p className="font-serif text-4xl text-accent">{m.value}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <section className="max-w-4xl mx-auto px-6 pb-24 grid md:grid-cols-[1fr_2fr] gap-12">
        <aside className="text-sm space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Year</p>
            <p>{p.year}</p>
          </div>
          {p.role ? (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Role</p>
              <p>{p.role}</p>
            </div>
          ) : null}
          {p.duration ? (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Timeline</p>
              <p>{p.duration}</p>
            </div>
          ) : null}
          {p.team ? (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Team</p>
              <p>{p.team}</p>
            </div>
          ) : null}
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Tech stack</p>
            <ul className="space-y-1">{p.tech.map((t: string) => <li key={t}>{t}</li>)}</ul>
          </div>
        </aside>
        <div className="space-y-12">
          <div>
            <h2 className="font-serif text-2xl mb-4">Features</h2>
            <ul className="space-y-2 font-serif text-lg text-muted-foreground">
              {p.features.map((f: string) => (
                <li key={f} className="flex gap-3"><span className="text-accent">§</span>{f}</li>
              ))}
            </ul>
          </div>
          {p.architecture ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">Architecture</h2>
              <p className="font-serif text-lg text-muted-foreground">{p.architecture}</p>
            </div>
          ) : null}
          {p.process && p.process.length > 0 ? (
            <div>
              <h2 className="font-serif text-2xl mb-6">How it came together</h2>
              <ol className="relative border-l border-border pl-8 space-y-8">
                {p.process.map((step: { title: string; detail: string }, i: number) => (
                  <li key={step.title} className="relative">
                    <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-[11px]">{i + 1}</span>
                    <h3 className="font-serif text-xl">{step.title}</h3>
                    <p className="mt-2 font-serif text-lg text-muted-foreground">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {p.testimonial ? (
            <figure className="rounded-2xl bg-secondary/60 border border-border p-8">
              <blockquote className="font-serif text-xl italic leading-relaxed">“{p.testimonial.quote}”</blockquote>
              <figcaption className="mt-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{p.testimonial.author}</figcaption>
            </figure>
          ) : null}
          {p.videoId ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">Demo</h2>
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${p.videoId}`}
                  title={`${p.title} demo`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ) : null}
          {p.screenshots && p.screenshots.length > 0 ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">Screenshots</h2>
              <div className="grid gap-4">
                {p.screenshots.map((s: string) => (<img key={s} src={s} alt="" loading="lazy" className="w-full" />))}
              </div>
            </div>
          ) : null}
          {p.challenges && p.challenges.length > 0 ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">Challenges</h2>
              <ul className="space-y-2 font-serif text-lg text-muted-foreground list-disc pl-5">
                {p.challenges.map((c: string) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          ) : null}
          {p.lessons && p.lessons.length > 0 ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">Lessons</h2>
              <ul className="space-y-2 font-serif text-lg text-muted-foreground list-disc pl-5">
                {p.lessons.map((c: string) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          ) : null}
          {p.future && p.future.length > 0 ? (
            <div>
              <h2 className="font-serif text-2xl mb-4">What's next</h2>
              <ul className="space-y-2 font-serif text-lg text-muted-foreground list-disc pl-5">
                {p.future.map((c: string) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </Layout>
  );
}