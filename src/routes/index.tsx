import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import heroImg from "@/assets/hero-desk.jpg";
import { allBlogs, allProjects, allNotes, formatDate } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const featuredEssay = allBlogs[0];
  const recentEssays = allBlogs.slice(0, 3);
  const recentProjects = allProjects.slice(0, 2);
  const recentNotes = allNotes.slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt=""
            className="w-full h-full object-cover opacity-40"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-32 md:pt-36 md:pb-44">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.35em] text-accent mb-6"
          >
            Volume I · A Slow Journal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight text-foreground max-w-4xl"
          >
            A quiet corner of the internet for{" "}
            <em className="text-accent">long-form</em> writing,{" "}
            <em className="text-accent">built things</em>, and the{" "}
            <em className="text-accent">books</em> that shaped them.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground font-serif italic"
          >
            Essays kept in plain text. Projects kept in the open. A private
            library made public, one shelf at a time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/85 transition-colors"
            >
              Begin reading
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-sm tracking-wide hover:bg-muted transition-colors"
            >
              See what I've made
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured essay */}
      {featuredEssay ? (
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-border">
          <div className="divider-orn mb-12 text-[10px] uppercase tracking-[0.3em]">
            Featured Essay
          </div>
          <Link to="/blog/$slug" params={{ slug: featuredEssay.slug }} className="group block">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
              {featuredEssay.category ?? "Essay"} · {formatDate(featuredEssay.date)} · {featuredEssay.readingMinutes} min
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight text-foreground group-hover:text-accent transition-colors max-w-3xl">
              {featuredEssay.title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground font-serif">
              {featuredEssay.excerpt}
            </p>
            <span className="mt-6 inline-block text-sm underline underline-offset-4 decoration-accent">
              Continue reading →
            </span>
          </Link>
        </section>
      ) : null}

      {/* Recent essays list */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-serif text-3xl text-foreground">Recent essays</h2>
          <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
            All essays →
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {recentEssays.map((post, i) => (
            <motion.li
              key={post.slug}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="grid md:grid-cols-[10rem_1fr_auto] gap-4 py-6 items-baseline group"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {formatDate(post.date)}
                </span>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-foreground group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                    {post.excerpt}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {post.readingMinutes} min
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Projects preview */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-serif text-3xl text-foreground">Selected projects</h2>
          <Link to="/projects" className="text-sm text-muted-foreground hover:text-foreground">
            All projects →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {recentProjects.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group block"
            >
              {p.cover ? (
                <div className="aspect-[4/3] overflow-hidden bg-muted mb-4">
                  <img
                    src={p.cover}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ) : null}
              <p className="text-xs uppercase tracking-[0.2em] text-accent mb-1">
                {p.year}
              </p>
              <h3 className="font-serif text-2xl text-foreground group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Notes strip */}
      <section className="bg-muted/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-3xl text-foreground">Field notes</h2>
            <Link to="/notes" className="text-sm text-muted-foreground hover:text-foreground">
              All notes →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recentNotes.map((n) => (
              <Link
                key={n.slug}
                to="/notes/$slug"
                params={{ slug: n.slug }}
                className="block p-6 bg-background border border-border hover:border-accent transition-colors"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">
                  {formatDate(n.date)}
                </p>
                <h3 className="font-serif text-xl text-foreground">{n.title}</h3>
                {n.excerpt ? (
                  <p className="mt-2 text-sm text-muted-foreground font-serif italic">
                    {n.excerpt}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
