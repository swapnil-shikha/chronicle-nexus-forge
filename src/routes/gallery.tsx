import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/site/Layout";
import { allGallery } from "@/lib/content";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Atelier" },
      { name: "description", content: "A slow accumulation of photographs — light, weather, and things that stayed still long enough." },
      { property: "og:title", content: "Gallery — Atelier" },
      { property: "og:description", content: "Photographs — light, weather, and quiet things." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [i, setI] = useState<number | null>(null);
  const open = i !== null ? allGallery[i] : null;

  return (
    <Layout>
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <p className="text-[11px] uppercase tracking-[0.35em] text-accent mb-4">Gallery</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight">Light, weather, still things</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground font-serif">
          Photographs collected slowly. Click any image to see it larger.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4">
          {allGallery.map((img, idx) => (
            <motion.button
              key={img.src}
              onClick={() => setI(idx)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 6) * 0.05 }}
              className="block w-full mb-4 overflow-hidden group"
            >
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-700"
              />
            </motion.button>
          ))}
        </div>
        {allGallery.length === 0 ? (
          <p className="text-center py-16 text-muted-foreground font-serif italic">
            Drop images into <code>src/assets/gallery/</code> and they will appear here.
          </p>
        ) : null}
      </section>

      <AnimatePresence>
        {open && i !== null ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-foreground/85 backdrop-blur-sm" onClick={() => setI(null)} />
            <button className="absolute top-6 right-6 p-2 text-background hover:bg-background/10 rounded z-10" onClick={() => setI(null)}><X /></button>
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 text-background hover:bg-background/10 rounded-full z-10"
              onClick={(e) => { e.stopPropagation(); setI((i + allGallery.length - 1) % allGallery.length); }}
            ><ChevronLeft /></button>
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-background hover:bg-background/10 rounded-full z-10"
              onClick={(e) => { e.stopPropagation(); setI((i + 1) % allGallery.length); }}
            ><ChevronRight /></button>
            <motion.img
              key={open.src}
              src={open.src}
              alt={open.name}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative max-h-[85vh] max-w-[90vw] object-contain shadow-2xl"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Layout>
  );
}