import heroImg from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Atelier Non Vanilla - alta costura"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <div className="reveal">
          <p className="text-ivory/80 text-[11px] tracking-wider-luxury uppercase mb-8">
            Bridal · Evening Wear · Haute Couture
          </p>
          <span className="divider-gold mb-10" />
        </div>

        <h1 className="reveal font-serif text-ivory text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl">
          Atelier <em className="italic font-light">Non Vanilla</em>
        </h1>

        <p className="reveal mt-8 max-w-xl text-ivory/85 font-light text-base sm:text-lg leading-relaxed">
          Diseños hechos a medida para mujeres que se atreven a ser únicas.
        </p>

        <div className="reveal mt-12 flex flex-col sm:flex-row gap-4">
          <a href="#citas" className="btn-outline-light !bg-ivory !text-ink !border-ivory hover:!bg-transparent hover:!text-ivory">
            Agendar cita
          </a>
          <a href="#galeria" className="btn-outline-light">Ver galería</a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ivory/70 text-[10px] tracking-[0.4em] uppercase">
          <span className="block w-px h-12 bg-ivory/50 mx-auto mb-3 animate-pulse" />
          Scroll
        </div>
      </div>
    </section>
  );
}
