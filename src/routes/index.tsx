import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Layout from "@/components/site/Layout";
import portrait from "@/assets/portrait.jpg";
import {
  allBlogs,
  allProjects,
  allNotes,
  allGallery,
  formatDate,
} from "@/lib/content";
import {
  Heart,
  Bookmark,
  Grid3x3,
  BookHeart,
  Sparkles,
  ChevronDown,
  Code2,
  Rocket,
} from "lucide-react";

export const Route = createFileRoute("/")(
  {
    component: Index,
  },
);

type FeedItem = {
  key: string;
  title: string;
  meta: string;
  excerpt?: string;
  to: string;
  params?: Record<string, string>;
  image?: string;
  kind: "story" | "project" | "diary";
  tall?: boolean;
};

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stats = [
    { label: "Projects", value: "3" },
    { label: "Institutes on Vidya ERP", value: "5+" },
    { label: "App on Play Store", value: "1" },
  ];

  const feed: FeedItem[] = [
    ...allBlogs.map((b, i) => ({
      key: `b-${b.slug}`,
      title: b.title,
      meta: `Story · ${formatDate(b.date)}`,
      excerpt: b.excerpt,
      to: "/blog/$slug",
      params: { slug: b.slug },
      image: b.cover,
      kind: "story" as const,
      tall: i % 3 === 0,
    })),
    ...allProjects.map((p) => ({
      key: `p-${p.slug}`,
      title: p.title,
      meta: `Project · ${p.year}`,
      excerpt: p.summary,
      to: "/projects/$slug",
      params: { slug: p.slug },
      image: p.cover,
      kind: "project" as const,
      tall: false,
    })),
    ...allNotes.map((n, i) => ({
      key: `n-${n.slug}`,
      title: n.title,
      meta: `Diary · ${formatDate(n.date)}`,
      excerpt: n.excerpt,
      to: "/notes/$slug",
      params: { slug: n.slug },
      image: allGallery[i % Math.max(allGallery.length, 1)]?.src,
      kind: "diary" as const,
      tall: i % 2 === 1,
    })),
  ];

  const highlights = [
    { label: "projects", to: "/projects", emoji: "🚀" },
    { label: "stories", to: "/blog", emoji: "📝" },
    { label: "diary", to: "/notes", emoji: "📔" },
    { label: "books", to: "/library", emoji: "📚" },
    { label: "timeline", to: "/timeline", emoji: "⏳" },
    { label: "achievements", to: "/achievements", emoji: "🏆" },
    { label: "about me", to: "/about", emoji: "👤" },
  ] as const;

  return (
    <Layout>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-40 transition-colors duration-300"
        style={{
          background:
            "radial-gradient(1200px 600px at 85% -10%, var(--accent), transparent 70%), radial-gradient(900px 500px at -10% 30%, var(--muted), transparent 70%), linear-gradient(180deg, var(--background), var(--background))",
        }}
      />

      {/* Profile header */}
      <section className="max-w-6xl mx-auto px-6 pt-10 md:pt-16 pb-10">
        <div className="grid gap-10 md:gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center">
          <div className="order-2 md:order-1">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4 flex items-center gap-2"
            >
              <Sparkles className="h-3 w-3" /> full-stack · mobile · devops
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1] text-foreground font-bold"
            >
              hi, i'm <span className="text-accent">Swapnil</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-md text-lg text-muted-foreground font-serif"
            >
              Full-stack & mobile developer. I build backend systems that run in
              production, not just in demos. Currently interning at Sofixs Nepal.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex gap-6"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-left">
                  <div className="font-serif text-3xl text-foreground font-bold">
                    {s.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-accent/30"
              >
                <Rocket className="h-4 w-4" /> View Projects
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-accent/40 bg-background/60 backdrop-blur text-sm text-foreground hover:bg-accent/10 transition-colors"
              >
                <Code2 className="h-4 w-4" /> Read Stories
              </Link>
            </motion.div>
          </div>

          <div className="order-1 md:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40, filter: "blur(24px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full max-w-md ml-auto"
            >
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-70 animate-pulse"
                style={{
                  background:
                    "conic-gradient(from 120deg, oklch(0.5 0.15 195), oklch(0.45 0.12 260), oklch(0.55 0.1 180), oklch(0.5 0.15 195))",
                }}
              />
              <motion.div
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full overflow-hidden rounded-[2rem] border-4 border-background shadow-[0_30px_80px_-30px_oklch(0.4_0.15_195/0.5)]"
              >
                <img
                  src={portrait}
                  alt="Swapnil"
                  width={768}
                  height={1024}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div className="absolute -bottom-4 -left-4 rounded-full bg-background/90 backdrop-blur px-4 py-2 shadow-lg border border-accent/30 text-xs font-serif text-foreground">
                ⚡ built for production
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll-down indicator */}
        <motion.button
          type="button"
          onClick={() =>
            window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" })
          }
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled ? 0 : 1 }}
          transition={{ duration: 0.4, delay: 1.2 }}
          className="mx-auto mt-12 flex flex-col items-center gap-2 text-accent hover:text-[oklch(0.8_0.18_195)] transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.35em]">scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="grid place-items-center h-10 w-10 rounded-full bg-accent/10 border border-accent/40 shadow-lg shadow-accent/20"
          >
            <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
          </motion.span>
        </motion.button>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-6 pb-6">
        <div className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {highlights.map((h) => (
            <Link
              key={h.label}
              to={h.to}
              className="flex flex-col items-center gap-2 shrink-0 group"
            >
              <div
                className="h-20 w-20 rounded-full p-[3px]"
                style={{
                  background:
                    "conic-gradient(from 0deg, oklch(0.55 0.15 195), oklch(0.45 0.12 260), oklch(0.5 0.1 180), oklch(0.55 0.15 195))",
                }}
              >
                <div className="h-full w-full rounded-full bg-background grid place-items-center text-2xl group-hover:scale-105 transition-transform">
                  {h.emoji}
                </div>
              </div>
              <span className="text-[11px] tracking-wide text-muted-foreground group-hover:text-foreground">
                {h.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Tab bar */}
      <section className="max-w-6xl mx-auto px-6 border-t border-accent/20">
        <div className="flex items-center justify-center gap-10 py-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground border-t-2 border-accent -mt-[1px] pt-4">
            <Grid3x3 className="h-3.5 w-3.5" /> feed
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground pt-4">
            <Bookmark className="h-3.5 w-3.5" /> saved
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground pt-4">
            <Heart className="h-3.5 w-3.5" /> loved
          </div>
        </div>
      </section>

      {/* Pinterest-y masonry feed */}
      <section className="max-w-6xl mx-auto px-6 py-8 pb-24">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {feed.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
              className="mb-4 break-inside-avoid"
            >
              <Link
                to={item.to}
                params={item.params as never}
                className="group block rounded-2xl overflow-hidden bg-card border border-accent/15 hover:border-accent/50 shadow-sm hover:shadow-xl hover:shadow-accent/10 transition-all"
              >
                {item.image ? (
                  <div
                    className={`overflow-hidden bg-muted ${
                      item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ) : (
                  <div
                    className={`grid place-items-center p-6 ${
                      item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                    style={{
                      background:
                        item.kind === "diary"
                          ? "linear-gradient(135deg, oklch(0.2 0.04 260), oklch(0.18 0.06 200))"
                          : item.kind === "story"
                            ? "linear-gradient(135deg, oklch(0.22 0.03 250), oklch(0.18 0.05 195))"
                            : "linear-gradient(135deg, oklch(0.2 0.05 195), oklch(0.16 0.08 210))",
                    }}
                  >
                    <p className="font-serif text-2xl text-center text-foreground/80 line-clamp-4 font-bold">
                      {item.title}
                    </p>
                  </div>
                )}
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-accent mb-1.5">
                    {item.meta}
                  </p>
                  <h3 className="font-serif text-lg leading-tight text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  {item.excerpt ? (
                    <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
                      {item.excerpt}
                    </p>
                  ) : null}
                  <div className="mt-3 flex items-center gap-3 text-muted-foreground text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3 w-3" /> {(i * 7 + 12) % 200}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bookmark className="h-3 w-3" /> save
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
