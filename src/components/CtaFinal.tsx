import bridal from "@/assets/g5.jpg";

export function CtaFinal() {
  return (
    <section id="contacto" className="relative py-32 md:py-48 px-6 overflow-hidden">
      <img src={bridal} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/55 to-black/70" />
      <div className="relative z-10 mx-auto max-w-3xl text-center reveal">
        <span className="divider-gold mb-8" />
        <h2 className="font-serif text-ivory text-4xl md:text-5xl lg:text-6xl leading-tight">
          Tu vestido empieza con <em className="italic">una conversación.</em>
        </h2>
        <p className="mt-8 text-ivory/85 text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
          Agenda una cita y empecemos a diseñar una pieza creada solo para ti.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#citas" className="btn-outline-light !bg-ivory !text-ink !border-ivory hover:!bg-transparent hover:!text-ivory">
            Agendar cita
          </a>
          <a
  href="https://wa.me/51939942879?text=Hola%20Atelier%20Non%20Vanilla.%20Me%20encantar%C3%ADa%20agendar%20una%20cita%20para%20conocer%20m%C3%A1s%20sobre%20sus%20dise%C3%B1os%20personalizados."
  target="_blank"
  rel="noopener noreferrer"
  className="btn-outline-light"
>
  Escribir por WhatsApp
</a>
        </div>
      </div>
    </section>
  );
}
