export function Booking() {
  return (
    <section id="citas" className="py-28 md:py-40 px-6 lg:px-10 bg-nude/40">
      <div className="mx-auto max-w-3xl text-center reveal">
        <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-5">Reserva</p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight">
          Agenda una <em className="italic">cita personalizada</em>
        </h2>
        <span className="divider-gold my-10" />
        <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto">
          Conversemos sobre la pieza que quieres crear. Reserva un espacio para conocer
          tu idea, tu estilo y el momento especial que deseas vestir.
        </p>

        <div className="mt-12">
          <a
            href="#"
            target="_blank"
            rel="noopener"
            className="btn-gold"
          >
            Calendarizar cita
          </a>
        </div>

        <p className="mt-8 text-xs text-muted-foreground/80 italic">
          Próximamente conecta aquí tu enlace de reservas.
        </p>
      </div>
    </section>
  );
}
