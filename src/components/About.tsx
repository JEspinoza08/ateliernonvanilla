import aboutImg from "@/assets/about.jpg";

export function About() {
  return (
    <section id="atelier" className="py-28 md:py-40 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal order-2 lg:order-1">
          <img src={aboutImg} alt="Atelier" loading="lazy" className="w-full h-[560px] object-cover" />
        </div>
        <div className="reveal order-1 lg:order-2">
          <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-6">El Atelier</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-ink">
            No diseñamos vestidos comunes. <em className="italic">Creamos piezas con historia.</em>
          </h2>
          <span className="divider-gold my-10" />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
            Atelier Non Vanilla es un espacio de diseño donde cada pieza nace desde la
            personalidad, el estilo y el momento especial de cada clienta. Vestidos de
            novia, gala y alta costura creados con detalle, sensibilidad y una visión
            diferente de la moda.
          </p>
          <div className="mt-10">
            <a href="#servicios" className="btn-outline-dark">Conocer servicios</a>
          </div>
        </div>
      </div>
    </section>
  );
}
