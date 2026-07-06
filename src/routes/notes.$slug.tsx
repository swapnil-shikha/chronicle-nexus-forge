import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import Markdown from "@/components/site/Markdown";
import { getNote, formatDate } from "@/lib/content";

export const Route = createFileRoute("/notes/$slug")({
  loader: ({ params }) => {
    const note = getNote(params.slug);
    if (!note) throw notFound();
    return { note };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Unavailable — Atelier" }, { name: "robots", content: "noindex" }] };
    const { note } = loaderData;
    return {
      meta: [
        { title: `${note.title} — Field Notes` },
        { name: "description", content: note.excerpt ?? note.title },
      ],
    };
  },
  component: NotePage,
  notFoundComponent: () => (
    <Layout><div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <h1 className="font-serif text-4xl mb-4">Note not found.</h1>
      <Link to="/notes" className="underline decoration-accent">All notes</Link>
    </div></Layout>
  ),
  errorComponent: ({ reset }) => (
    <Layout><div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <h1 className="font-serif text-3xl mb-4">Something went wrong.</h1>
      <button onClick={reset} className="underline decoration-accent">Try again</button>
    </div></Layout>
  ),
});

function NotePage() {
  const { note } = Route.useLoaderData();
  return (
    <Layout>
      <article className="max-w-2xl mx-auto px-6 pt-24 pb-24">
        <Link to="/notes" className="text-xs uppercase tracking-[0.3em] text-accent">← Field notes</Link>
        <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{formatDate(note.date)}</p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl leading-tight">{note.title}</h1>
        <div className="divider-orn my-10 text-[10px] uppercase tracking-[0.3em]">§</div>
        <div className="prose-editorial">
          <Markdown>{note.content}</Markdown>
        </div>
      </article>
    </Layout>
  );
}