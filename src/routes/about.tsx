import { createFileRoute, Link } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Swapnil" },
      { name: "description", content: "About Swapnil — Full-stack & mobile developer, backend architecture and DevOps specialist." },
      { property: "og:title", content: "About — Swapnil" },
      { property: "og:description", content: "Full-stack & mobile developer building production systems." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <article className="max-w-2xl mx-auto px-6 pt-24 pb-24 prose-editorial">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4 font-sans">About</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Swapnil</h1>

        <p className="mt-8">
          I'm a final-year computer science student based in Jodhpur, currently interning at{" "}
          <strong>Sofixs Nepal</strong>, where I split my time between full-stack web and mobile app
          development. My strongest interest is <strong>backend architecture and DevOps</strong> — I like the parts
          of a system most people never see: the infra, the pipelines, the things that keep it
          running at 2am.
        </p>

        <h2>Currently Working On</h2>
        <p>
          Interning at <strong>Sofixs Nepal</strong> as a Full Stack & Mobile App Developer —
          building and shipping real products. My current focus includes the{" "}
          <Link to="/projects/$slug" params={{ slug: "oho-rooms" }}>OHO Rooms</Link> property rental
          app (live on the Play Store) and maintaining production systems across React Native,
          Firebase, Node.js, and AWS.
        </p>

        <h2>Outside of Code</h2>
        <p>
          I've won a 400m race, and I've led as a <strong>PR Team Lead</strong> for the college tech
          fest at JIET Jodhpur. Both taught me a version of the same thing engineering does — show up,
          execute under pressure, don't wait for perfect conditions.
        </p>

        <h2>Education</h2>
        <p>
          Final-year B.Tech CSE student at <strong>JIET Jodhpur</strong> with a CGPA of ~9.39.
          The coursework matters less than the projects — but the GPA didn't hurt.
        </p>

        <h2>Colophon</h2>
        <p>
          This portfolio is built with TanStack Start, Tailwind, and Framer Motion. The content
          lives in plain JSON and Markdown files — no CMS, no database. Adding a project means
          adding a <code>.json</code> file. That's the kind of simplicity I like.
        </p>
        <p>
          If any of this resonates, <Link to="/projects">check out my projects</Link> or{" "}
          <Link to="/blog">read some stories</Link> about what building in production actually looks like.
        </p>
      </article>
    </Layout>
  );
}