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
  Flame,
  Globe,
  Layers,
  Cpu,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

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

  const techBadges = [
    { label: "React Native", icon: Cpu },
    { label: "Node.js", icon: Code2 },
    { label: "Firebase", icon: Flame },
    { label: "AWS EC2", icon: Globe },
    { label: "DevOps", icon: Layers },
  ];

  const stats = [
    { label: "Production Projects", value: "3", sub: "Vidya ERP · OHO Rooms · MoodLift" },
    { label: "Institutes on Vidya ERP", value: "5+", sub: "Daily live operations" },
    { label: "App on Play Store", value: "1", sub: "OHO Rooms Live" },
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
    { label: "projects", to: "/projects", emoji: "🌸" },
    { label: "stories", to: "/blog", emoji: "💖" },
    { label: "diary", to: "/notes", emoji: "📔" },
    { label: "books", to: "/library", emoji: "📚" },
    { label: "timeline", to: "/timeline", emoji: "⏳" },
    { label: "achievements", to: "/achievements", emoji: "🏆" },
    { label: "about me", to: "/about", emoji: "✨" },
  ] as const;

  return (
    <Layout>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-60 transition-colors duration-500"
        style={{
          background:
            "radial-gradient(1200px 600px at 85% -10%, color-mix(in oklab, var(--accent) 30%, transparent), transparent 70%), radial-gradient(900px 500px at -10% 30%, color-mix(in oklab, var(--blush) 40%, transparent), transparent 70%), linear-gradient(180deg, var(--background), var(--background))",
        }}
      />

      {/* Profile header */}
      <section className="max-w-6xl mx-auto px-6 pt-10 md:pt-16 pb-12">
        <div className="grid gap-10 md:gap-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center">
          <div className="order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full pink-glass text-xs font-medium text-accent mb-5 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Full-Stack & Mobile Developer · Sofixs Nepal Intern</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-foreground font-bold"
            >
              hi, i'm{" "}
              <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 dark:from-pink-400 dark:via-rose-300 dark:to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
                Swapnil
              </span>{" "}
              <span className="inline-block animate-bounce text-3xl md:text-5xl">🌸</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-lg text-lg md:text-xl text-muted-foreground font-serif leading-relaxed"
            >
              Full-stack & mobile developer. I build backend systems that run in
              production, not just in demos — with backend architecture and DevOps
              where I specialize.
            </motion.p>

            {/* Tech pills row */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {techBadges.map((badge) => {
                const IconComp = badge.icon;
                return (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-accent/10 border border-accent/25 text-foreground hover:bg-accent/20 hover:border-accent transition-all cursor-default"
                  >
                    <IconComp className="h-3 w-3 text-accent" />
                    {badge.label}
                  </span>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-3 gap-3 md:gap-4 max-w-lg"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="pink-glass rounded-2xl p-4 text-left hover:scale-[1.03] transition-transform shadow-sm"
                >
                  <div className="font-serif text-3xl md:text-4xl text-accent font-bold">
                    {s.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-foreground font-semibold mt-1">
                    {s.label}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
                    {s.sub}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3.5"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-all pink-glow hover:scale-105"
              >
                <Rocket className="h-4 w-4" /> View Projects
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full pink-glass text-sm text-foreground font-medium hover:bg-accent/15 hover:border-accent transition-all hover:scale-105"
              >
                <Code2 className="h-4 w-4 text-accent" /> Read Stories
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
                className="absolute -inset-4 rounded-[2.5rem] blur-2xl opacity-70 animate-pulse"
                style={{
                  background:
                    "conic-gradient(from 120deg, oklch(0.7 0.28 350), oklch(0.8 0.2 320), oklch(0.85 0.15 30), oklch(0.7 0.28 350))",
                }}
              />
              <motion.div
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full overflow-hidden rounded-[2.5rem] border-4 border-background shadow-2xl pink-glow-lg"
              >
                <img
                  src={portrait}
                  alt="Swapnil"
                  width={768}
                  height={1024}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
              <div className="absolute -bottom-4 -left-4 rounded-full pink-glass px-4 py-2 shadow-xl border border-accent/40 text-xs font-serif font-semibold text-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>built for production</span>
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
          className="mx-auto mt-12 flex flex-col items-center gap-2 text-accent hover:opacity-80 transition-opacity"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] font-semibold">explore</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="grid place-items-center h-10 w-10 rounded-full pink-glass border border-accent/40 shadow-md"
          >
            <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
          </motion.span>
        </motion.button>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-6 pb-8">
        <div className="flex gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {highlights.map((h) => (
            <Link
              key={h.label}
              to={h.to}
              className="flex flex-col items-center gap-2 shrink-0 group"
            >
              <div
                className="h-20 w-20 rounded-full p-[3px] shadow-sm transition-transform group-hover:scale-105"
                style={{
                  background:
                    "conic-gradient(from 0deg, oklch(0.7 0.28 350), oklch(0.85 0.18 320), oklch(0.75 0.25 30), oklch(0.7 0.28 350))",
                }}
              >
                <div className="h-full w-full rounded-full bg-background grid place-items-center text-2xl group-hover:scale-105 transition-transform">
                  {h.emoji}
                </div>
              </div>
              <span className="text-[11px] font-medium tracking-wide text-muted-foreground group-hover:text-accent transition-colors">
                {h.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Tab bar */}
      <section className="max-w-6xl mx-auto px-6 border-t border-accent/20">
        <div className="flex items-center justify-center gap-10 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent border-t-2 border-accent -mt-[1px] pt-4">
            <Grid3x3 className="h-3.5 w-3.5" /> feed
          </div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground pt-4">
            <Bookmark className="h-3.5 w-3.5" /> saved
          </div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground pt-4">
            <Heart className="h-3.5 w-3.5" /> loved
          </div>
        </div>
      </section>

      {/* Masonry feed */}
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
                className="group block rounded-2xl overflow-hidden bg-card border border-accent/20 hover:border-accent shadow-sm hover:shadow-xl hover:shadow-pink-500/15 transition-all duration-300"
              >
                {item.image ? (
                  <div
                    className={`overflow-hidden bg-muted relative ${
                      item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full pink-glass text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm">
                      {item.kind}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`grid place-items-center p-6 ${
                      item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                    style={{
                      background:
                        item.kind === "diary"
                          ? "linear-gradient(135deg, oklch(0.94 0.06 350), oklch(0.9 0.1 320))"
                          : item.kind === "story"
                            ? "linear-gradient(135deg, oklch(0.95 0.05 30), oklch(0.91 0.09 350))"
                            : "linear-gradient(135deg, oklch(0.92 0.08 340), oklch(0.88 0.12 350))",
                    }}
                  >
                    <p className="font-serif text-2xl text-center text-foreground/90 line-clamp-4 font-bold">
                      {item.title}
                    </p>
                  </div>
                )}
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent mb-1.5">
                    {item.meta}
                  </p>
                  <h3 className="font-serif text-lg leading-tight text-foreground font-bold group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  {item.excerpt ? (
                    <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  ) : null}
                  <div className="mt-3 flex items-center gap-3 text-muted-foreground text-xs font-medium">
                    <span className="inline-flex items-center gap-1 group-hover:text-accent transition-colors">
                      <Heart className="h-3 w-3" /> {(i * 7 + 14) % 180 + 20}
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
