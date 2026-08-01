import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import Layout from "@/components/site/Layout";
import Markdown from "@/components/site/Markdown";
import { extractToc, formatDate, getBlog, relatedBlogs, type BlogPost as BlogPostType, type TocItem } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlog(params.slug);
    if (!post) throw notFound();
    return { post, toc: extractToc(post.content), related: relatedBlogs(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable — Swapnil" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — Swapnil` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: post.date },
      ],
    };
  },
  component: BlogPost,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function NotFound() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Missing</p>
        <h1 className="font-serif text-4xl mb-4">This essay is not on the shelf.</h1>
        <Link to="/blog" className="underline underline-offset-4 decoration-accent">Back to the journal</Link>
      </div>
    </Layout>
  );
}

function ErrorView({ reset }: { error: Error; reset: () => void }) {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-3xl mb-4">Something interrupted the reading.</h1>
        <button onClick={reset} className="underline decoration-accent">Try again</button>
      </div>
    </Layout>
  );
}

function BlogPost() {
  const { post, toc, related } = Route.useLoaderData();
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll("article h2, article h3")) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [post.slug]);

  return (
    <Layout>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-accent origin-left z-50"
      />
      <article className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <header className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <Link to="/blog" className="text-xs uppercase tracking-[0.3em] text-accent hover:text-foreground">
            ← {post.category ?? "Essay"}
          </Link>
          <h1 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">{post.title}</h1>
          <p className="mt-6 text-lg text-muted-foreground font-serif italic max-w-xl mx-auto">{post.excerpt}</p>
          <div className="mt-8 flex justify-center items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readingMinutes} minute read</span>
            {post.author ? (<><span>·</span><span>{post.author}</span></>) : null}
          </div>
          <div className="divider-orn mt-10 text-[10px] uppercase tracking-[0.3em]">§</div>
        </header>
        <div className="grid lg:grid-cols-[1fr_minmax(auto,68ch)_1fr] gap-8">
          <aside className="hidden lg:block">
            {toc.length > 0 ? (
              <div className="sticky top-24 pr-4">
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">In this essay</p>
                <ul className="space-y-2 text-sm">
                  {toc.map((item: TocItem) => (
                    <li key={item.id} style={{ paddingLeft: (item.level - 2) * 12 }}>
                      <a
                        href={`#${item.id}`}
                        className={`transition-colors ${activeId === item.id ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}
                      >{item.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
          <div className="prose-editorial dropcap mx-auto">
            <Markdown>{post.content}</Markdown>
          </div>
          <div className="hidden lg:block" />
        </div>
        {post.tags && post.tags.length > 0 ? (
          <div className="max-w-2xl mx-auto mt-16 pt-8 border-t border-border flex flex-wrap gap-2">
            {post.tags.map((t: string) => (
              <span key={t} className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 border border-border text-muted-foreground">{t}</span>
            ))}
          </div>
        ) : null}
      </article>
      {related.length > 0 ? (
        <section className="max-w-5xl mx-auto px-6 mt-24 pb-24">
          <div className="divider-orn mb-10 text-[10px] uppercase tracking-[0.3em]">Read next</div>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((r: BlogPostType) => (
              <Link key={r.slug} to="/blog/$slug" params={{ slug: r.slug }} className="group block">
                <p className="text-[10px] uppercase tracking-[0.25em] text-accent mb-2">{r.category ?? "Essay"}</p>
                <h3 className="font-serif text-xl leading-tight group-hover:text-accent transition-colors">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </Layout>
  );
}