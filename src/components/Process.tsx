const steps = [
  { n: "01", title: "Agenda tu cita", desc: "Reserva un espacio íntimo en el atelier." },
  { n: "02", title: "Conversamos tu idea", desc: "Escuchamos tu historia, estilo y ocasión." },
  { n: "03", title: "Propuesta de diseño", desc: "Creamos bocetos exclusivos para ti." },
  { n: "04", title: "Telas y detalles", desc: "Seleccionamos materiales nobles y acabados." },
  { n: "05", title: "Fittings personalizados", desc: "Pruebas y ajustes hasta la perfección." },
  { n: "06", title: "Tu pieza única", desc: "Entregamos un diseño hecho solo para ti." },
];

export function Process() {
  return (
    <section id="proceso" className="py-28 md:py-40 px-6 lg:px-10 bg-ink text-ivory">
      <div className="mx-auto max-w-7xl">
        <div className="text-center reveal max-w-2xl mx-auto mb-20">
          <p className="text-[11px] tracking-wider-luxury uppercase text-gold mb-5">La Experiencia</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
            La experiencia <em className="italic">Non Vanilla</em>
          </h2>
          <span className="divider-gold mt-8" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {steps.map((s, i) => (
            <div key={s.n} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <p className="font-serif text-gold text-5xl mb-4">{s.n}</p>
              <div className="w-12 h-px bg-ivory/30 mb-5" />
              <h3 className="font-serif text-2xl mb-3">{s.title}</h3>
              <p className="text-sm text-ivory/70 font-light leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
