import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { allBlogs, allProjects, allNotes } from "@/lib/content";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: { path: string; lastmod?: string; priority?: string }[] = [
          { path: "/", priority: "1.0" },
          { path: "/blog", priority: "0.9" },
          { path: "/projects", priority: "0.9" },
          { path: "/library", priority: "0.7" },
          { path: "/notes", priority: "0.7" },
          { path: "/gallery", priority: "0.6" },
          { path: "/timeline", priority: "0.6" },
          { path: "/achievements", priority: "0.5" },
          { path: "/certificates", priority: "0.5" },
          { path: "/about", priority: "0.5" },
          ...allBlogs.map((b) => ({ path: `/blog/${b.slug}`, lastmod: b.date, priority: "0.8" })),
          ...allProjects.map((p) => ({ path: `/projects/${p.slug}`, priority: "0.7" })),
          ...allNotes.map((n) => ({ path: `/notes/${n.slug}`, lastmod: n.date, priority: "0.5" })),
        ];
        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ].filter(Boolean).join("\n"),
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});