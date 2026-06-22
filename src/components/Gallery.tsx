import { useState } from "react";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";

const items = [
  { src: g1, cat: "Bridal", span: "row-span-2" },
  { src: g2, cat: "Evening Wear", span: "" },
  { src: g3, cat: "Detalles", span: "" },
  { src: g4, cat: "Behind the scenes", span: "" },
  { src: g5, cat: "Bridal", span: "row-span-2" },
  { src: g6, cat: "Detalles", span: "" },
];

const cats = ["Todo", "Bridal", "Evening Wear", "Detalles", "Behind the scenes"];

export function Gallery() {
  const [filter, setFilter] = useState("Todo");
  const filtered = filter === "Todo" ? items : items.filter((i) => i.cat === filter);

  return (
    <section id="galeria" className="py-28 md:py-40 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center reveal max-w-2xl mx-auto mb-14">
          <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-5">Portafolio</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight">
            Una galería de <em className="italic">momentos únicos.</em>
          </h2>
          <span className="divider-gold mt-8" />
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-14 reveal">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`text-[11px] uppercase tracking-[0.28em] pb-1 border-b transition-colors ${
                filter === c ? "text-ink border-gold" : "text-muted-foreground border-transparent hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[260px] md:auto-rows-[340px] gap-3 md:gap-5">
          {filtered.map((it, i) => (
            <figure
              key={i}
              className={`reveal overflow-hidden group relative ${it.span}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={it.src}
                alt={it.cat}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
              />
              <figcaption className="absolute bottom-4 left-4 text-ivory text-[10px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 transition-opacity bg-ink/40 px-3 py-1 backdrop-blur-sm">
                {it.cat}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
