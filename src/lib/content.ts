function readingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = words / 220;
  return { minutes, words };
}

// Minimal YAML-ish frontmatter parser (browser-safe, no Buffer).
// Supports: string, number, boolean, and inline [a, b, "c"] arrays.
function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, content: raw };
  const [, block, content] = m;
  const data: Record<string, unknown> = {};
  for (const line of block.split(/\r?\n/)) {
    const mm = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (!mm) continue;
    const key = mm[1];
    let val: string = mm[2].trim();
    if (!val) { data[key] = ""; continue; }
    if (val.startsWith("[") && val.endsWith("]")) {
      data[key] = val
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
      continue;
    }
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (val === "true" || val === "false") { data[key] = val === "true"; continue; }
    if (/^-?\d+(\.\d+)?$/.test(val)) { data[key] = Number(val); continue; }
    data[key] = val;
  }
  return { data, content: content ?? "" };
}

export type BlogFrontmatter = {
  title: string;
  date: string;
  excerpt: string;
  tags?: string[];
  category?: string;
  cover?: string;
  author?: string;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
  wordCount: number;
};

export type NoteFrontmatter = {
  title: string;
  date: string;
  excerpt?: string;
  tags?: string[];
};

export type Note = NoteFrontmatter & {
  slug: string;
  content: string;
};

export type ProjectScreenshot = { src: string; caption?: string };
export type ProjectLink = {
  label: string;
  url: string;
  kind?: "live" | "code" | "docs" | "package" | "article" | "design" | "other";
};

export type ProjectFrontmatter = {
  title: string;
  slug: string;
  year: number;
  summary: string;
  cover?: string;
  tech: string[];
  features: string[];
  screenshots?: (string | ProjectScreenshot)[];
  links?: ProjectLink[];
  architecture?: string;
  videoId?: string;
  github?: string;
  live?: string;
  challenges?: string[];
  lessons?: string[];
  future?: string[];
  content?: string;
  tagline?: string;
  role?: string;
  duration?: string;
  status?: "shipped" | "in progress" | "archived" | "experiment";
  team?: string;
  category?: string;
  metrics?: { label: string; value: string }[];
  process?: { title: string; detail: string }[];
  testimonial?: { quote: string; author: string };
};

function parseMarkdown<T>(raw: string, slug: string) {
  const { data, content } = parseFrontmatter(raw);
  return { data: data as T, content, slug };
}

function slugify(path: string) {
  const name = path.split("/").pop() ?? "";
  return name.replace(/\.(md|mdx)$/i, "");
}

// ---------- Blogs ----------
const blogFiles = import.meta.glob("/content/blogs/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export const allBlogs: BlogPost[] = Object.entries(blogFiles)
  .map(([path, raw]) => {
    const slug = slugify(path);
    const { data, content } = parseMarkdown<BlogFrontmatter>(raw, slug);
    const rt = readingTime(content);
    return {
      ...data,
      slug,
      content,
      readingMinutes: Math.max(1, Math.round(rt.minutes)),
      wordCount: rt.words,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getBlog(slug: string) {
  return allBlogs.find((b) => b.slug === slug);
}

export function relatedBlogs(slug: string, limit = 3): BlogPost[] {
  const current = getBlog(slug);
  if (!current) return [];
  const tags = new Set(current.tags ?? []);
  return allBlogs
    .filter((b) => b.slug !== slug)
    .map((b) => ({
      post: b,
      score: (b.tags ?? []).filter((t) => tags.has(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.post);
}

// ---------- Notes ----------
const noteFiles = import.meta.glob("/content/notes/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export const allNotes: Note[] = Object.entries(noteFiles)
  .map(([path, raw]) => {
    const slug = slugify(path);
    const { data, content } = parseMarkdown<NoteFrontmatter>(raw, slug);
    return { ...data, slug, content };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getNote(slug: string) {
  return allNotes.find((n) => n.slug === slug);
}

// ---------- Projects ----------
const projectFiles = import.meta.glob("/content/projects/*.json", {
  eager: true,
  import: "default",
}) as Record<string, ProjectFrontmatter>;

export const allProjects: ProjectFrontmatter[] = Object.values(projectFiles).sort(
  (a, b) => b.year - a.year,
);

export function getProject(slug: string) {
  return allProjects.find((p) => p.slug === slug);
}

// ---------- Books ----------
export type Book = {
  slug: string;
  title: string;
  author: string;
  cover: string;
  rating: number;
  status: "reading" | "finished" | "to-read";
  started?: string;
  finished?: string;
  summary: string;
  takeaways: string[];
  quotes: string[];
  notes: string;
};
const booksModule = import.meta.glob("/content/books/books.json", {
  eager: true,
  import: "default",
}) as Record<string, Book[]>;
export const allBooks: Book[] = Object.values(booksModule)[0] ?? [];

// ---------- Achievements ----------
export type Achievement = {
  title: string;
  date: string;
  category: string;
  description: string;
};
const achievementsModule = import.meta.glob(
  "/content/achievements/achievements.json",
  { eager: true, import: "default" },
) as Record<string, Achievement[]>;
export const allAchievements: Achievement[] = (
  Object.values(achievementsModule)[0] ?? []
).slice().sort((a, b) => (a.date < b.date ? 1 : -1));

// ---------- Certificates ----------
export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
};
const certificatesModule = import.meta.glob(
  "/content/certificates/certificates.json",
  { eager: true, import: "default" },
) as Record<string, Certificate[]>;
export const allCertificates: Certificate[] = (
  Object.values(certificatesModule)[0] ?? []
).slice().sort((a, b) => (a.date < b.date ? 1 : -1));

// ---------- Timeline ----------
export type TimelineEvent = {
  year: string;
  date?: string;
  title: string;
  description: string;
  type: "milestone" | "work" | "study" | "life" | "project";
};
const timelineModule = import.meta.glob("/content/timeline/timeline.json", {
  eager: true,
  import: "default",
}) as Record<string, TimelineEvent[]>;
export const allTimeline: TimelineEvent[] = (
  Object.values(timelineModule)[0] ?? []
).slice().sort((a, b) => (a.year < b.year ? 1 : -1));

// ---------- Gallery ----------
const galleryFiles = import.meta.glob(
  "/src/assets/gallery/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
) as Record<string, string>;

export type GalleryImage = { src: string; name: string };
export const allGallery: GalleryImage[] = Object.entries(galleryFiles).map(
  ([path, src]) => ({
    src,
    name: path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "",
  }),
);

// ---------- Unified search index ----------
export type SearchDoc = {
  id: string;
  kind: "blog" | "project" | "book" | "note" | "achievement";
  title: string;
  excerpt: string;
  url: string;
  tags?: string[];
  body: string;
};

export const searchIndex: SearchDoc[] = [
  ...allBlogs.map((b) => ({
    id: `blog:${b.slug}`,
    kind: "blog" as const,
    title: b.title,
    excerpt: b.excerpt,
    url: `/blog/${b.slug}`,
    tags: b.tags,
    body: b.content,
  })),
  ...allProjects.map((p) => ({
    id: `project:${p.slug}`,
    kind: "project" as const,
    title: p.title,
    excerpt: p.summary,
    url: `/projects/${p.slug}`,
    tags: p.tech,
    body: [p.summary, ...(p.features ?? []), ...(p.lessons ?? [])].join(" "),
  })),
  ...allBooks.map((b) => ({
    id: `book:${b.slug}`,
    kind: "book" as const,
    title: `${b.title} — ${b.author}`,
    excerpt: b.summary,
    url: `/library#${b.slug}`,
    body: [b.summary, b.notes, ...b.takeaways, ...b.quotes].join(" "),
  })),
  ...allNotes.map((n) => ({
    id: `note:${n.slug}`,
    kind: "note" as const,
    title: n.title,
    excerpt: n.excerpt ?? "",
    url: `/notes/${n.slug}`,
    tags: n.tags,
    body: n.content,
  })),
  ...allAchievements.map((a, i) => ({
    id: `achievement:${i}`,
    kind: "achievement" as const,
    title: a.title,
    excerpt: a.description,
    url: `/achievements`,
    body: [a.description, a.category].join(" "),
  })),
];

export type TocItem = { id: string; text: string; level: number };
export function extractToc(markdown: string): TocItem[] {
  const lines = markdown.split("\n");
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+)$/.exec(line);
    if (!m) continue;
    const level = m[1].length;
    const text = m[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    toc.push({ id, text, level });
  }
  return toc;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}