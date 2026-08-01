import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allBlogs, formatDate } from "@/lib/content";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Stories — Swapnil" },
      { name: "description", content: "Engineering stories — production bugs, system design decisions, and lessons learned the hard way." },
      { property: "og:title", content: "Stories — Swapnil" },
      { property: "og:description", content: "Engineering stories from production." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [tag, setTag] = useState<string | null>(null);
  const allTags = useMemo(() => {
    const s = new Set<string>();
    allBlogs.forEach((b) => b.tags?.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, []);
  const posts = tag ? allBlogs.filter((b) => b.tags?.includes(tag)) : allBlogs;

  return (
    <Layout>
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">
          The Journal
        </p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Essays</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground font-serif">
          A slow, ongoing collection of long-form writing. Read them in any
          order, in any weather.
        </p>
        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setTag(null)}
            className={`text-xs uppercase tracking-[0.18em] px-3 py-1.5 border transition ${
              tag === null ? "border-accent text-accent" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >All</button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`text-xs uppercase tracking-[0.18em] px-3 py-1.5 border transition ${
                tag === t ? "border-accent text-accent" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >{t}</button>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <ul className="divide-y divide-border">
          {posts.map((post, i) => (
            <motion.li
              key={post.slug}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <Link to="/blog/$slug" params={{ slug: post.slug }} className="block py-8 group">
                <div className="flex flex-wrap items-baseline gap-4 mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{formatDate(post.date)}</span>
                  <span>·</span>
                  <span className="text-accent">{post.category ?? "Essay"}</span>
                  <span>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-lg text-muted-foreground font-serif max-w-2xl">
                  {post.excerpt}
                </p>
              </Link>
            </motion.li>
          ))}
        </ul>
        {posts.length === 0 ? (
          <p className="text-center py-16 text-muted-foreground font-serif italic">Nothing here yet with that tag.</p>
        ) : null}
      </section>
    </Layout>
  );
}