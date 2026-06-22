const items = [
  {
    quote:
      "Me sentí escuchada en cada detalle. El vestido era exactamente lo que soñaba, pero mejor.",
    name: "M. R.",
    role: "Novia",
  },
  {
    quote:
      "Una pieza única, hecha para mí. La calidad y el diseño superaron toda expectativa.",
    name: "L. S.",
    role: "Invitada de gala",
  },
  {
    quote:
      "Un proceso íntimo y artesanal. Mi vestido se convirtió en una obra que voy a atesorar siempre.",
    name: "A. V.",
    role: "Clienta de alta costura",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 md:py-40 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center reveal mb-20">
          <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-5">Testimonios</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight">
            Palabras de <em className="italic">nuestras clientas.</em>
          </h2>
          <span className="divider-gold mt-8" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
          {items.map((t, i) => (
            <blockquote
              key={i}
              className="reveal text-center px-4"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="font-serif text-gold text-5xl leading-none mb-6">"</p>
              <p className="font-serif italic text-xl md:text-2xl text-ink leading-relaxed">
                {t.quote}
              </p>
              <footer className="mt-8">
                <p className="text-sm tracking-[0.28em] uppercase text-ink">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
