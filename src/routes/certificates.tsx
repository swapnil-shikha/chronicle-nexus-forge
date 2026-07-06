import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import { allCertificates, formatDate } from "@/lib/content";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — Atelier" },
      { name: "description", content: "Certificates, credentials, and other pieces of paper." },
      { property: "og:title", content: "Certificates — Atelier" },
      { property: "og:description", content: "Certificates and credentials." },
    ],
  }),
  component: Certificates,
});

function Certificates() {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">Credentials</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Certificates</h1>
      </section>
      <section className="max-w-3xl mx-auto px-6 pb-24 grid gap-4">
        {allCertificates.map((c) => (
          <div key={`${c.date}-${c.title}`} className="p-6 border border-border bg-card">
            <p className="text-[10px] uppercase tracking-[0.25em] text-accent mb-2">{c.issuer} · {formatDate(c.date)}</p>
            <h2 className="font-serif text-xl">{c.title}</h2>
            {c.credentialId ? <p className="mt-1 text-xs text-muted-foreground font-mono">{c.credentialId}</p> : null}
            {c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm underline decoration-accent">Verify →</a> : null}
          </div>
        ))}
      </section>
    </Layout>
  );
}