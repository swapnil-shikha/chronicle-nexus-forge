import { createFileRoute, Link } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Atelier" },
      { name: "description", content: "About the person keeping this journal, and why it exists." },
      { property: "og:title", content: "About — Atelier" },
      { property: "og:description", content: "About the person keeping this journal." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <article className="max-w-2xl mx-auto px-6 pt-24 pb-24 prose-editorial">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4 font-sans">Colophon</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">About</h1>
        <p className="mt-8">
          Atelier is a small, static corner of the internet — a place to keep long-form
          writing, notes on the books that shaped a year, and case studies of things I have made.
        </p>
        <p>
          Every page you see here comes from a plain-text file kept beside the code.
          There is no database, no login, no dashboard. Adding a new essay means adding a new
          <code>.md</code> file. Adding a book means editing <code>books.json</code>. That's it.
        </p>
        <h2>Colophon</h2>
        <p>
          Set in <em>Cormorant Garamond</em> and <em>Inter</em>. Built with TanStack Start,
          Tailwind, and Framer Motion. Deployed as pure static files.
        </p>
        <p>
          If any of this resonates, <Link to="/blog">read an essay</Link> or{" "}
          <Link to="/library">browse the library</Link>. Everything here rewards a slow morning.
        </p>
      </article>
    </Layout>
  );
}