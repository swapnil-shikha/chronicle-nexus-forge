import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import { getProject } from "@/lib/content";
import { motion } from "framer-motion";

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