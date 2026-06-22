import bridal from "@/assets/bridal.jpg";
import evening from "@/assets/evening.jpg";
import couture from "@/assets/couture.jpg";
import atelier from "@/assets/atelier.jpg";

const services = [
  { img: bridal, title: "Vestidos de Novia", desc: "Piezas personalizadas para el día más esperado, diseñadas alrededor de tu historia." },
  { img: evening, title: "Evening Wear", desc: "Vestidos de gala con presencia y elegancia para ocasiones inolvidables." },
  { img: couture, title: "Alta Costura", desc: "Creaciones únicas con técnicas artesanales, bordados y telas excepcionales." },
  { img: atelier, title: "Asesoría y Fittings", desc: "Acompañamiento personalizado en diseño, pruebas y ajustes a tu medida." },
];

export function Services() {
  return (
    <section id="servicios" className="py-28 md:py-40 px-6 lg:px-10 bg-champagne/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center reveal max-w-2xl mx-auto mb-20">
          <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-5">Servicios</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight">
            Diseño a medida, <em className="italic">de principio a fin.</em>
          </h2>
          <span className="divider-gold mt-8" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <article key={s.title} className="reveal group" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="overflow-hidden mb-6 aspect-[3/4]">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-2xl text-ink mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
