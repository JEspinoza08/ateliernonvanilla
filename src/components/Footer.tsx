import logo from "@/assets/logo.jpg";
export function Footer() {
  return (
    <footer className="bg-ink text-ivory/80 px-6 lg:px-10 py-20">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <img src={logo} alt="" className="h-12 w-12 rounded-full object-cover" />
            <span className="font-serif text-2xl tracking-[0.18em] uppercase text-ivory">
              Non Vanilla
            </span>
          </div>
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
            Bridal · Evening Wear · Haute Couture
          </p>
          <p className="text-sm font-light text-ivory/60 max-w-sm leading-relaxed">
            Un atelier de diseño dedicado a crear piezas únicas con sensibilidad,
            detalle y una visión diferente de la moda.
          </p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-ivory mb-5">Navegación</p>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#atelier" className="hover:text-gold transition-colors">Atelier</a></li>
            <li><a href="#servicios" className="hover:text-gold transition-colors">Servicios</a></li>
            <li><a href="#galeria" className="hover:text-gold transition-colors">Galería</a></li>
            <li><a href="#citas" className="hover:text-gold transition-colors">Agenda tu cita</a></li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-ivory mb-5">Contacto</p>
          <ul className="space-y-3 text-sm font-light">
            <li>
              <a href="https://instagram.com/ateliernonvanilla" target="_blank" rel="noopener" className="hover:text-gold transition-colors">
                Instagram
              </a>
            </li>
            <li><a href="#contacto" className="hover:text-gold transition-colors">Contacto</a></li>
            <li><a href="#citas" className="hover:text-gold transition-colors">Reservar</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-ivory/40">
        <p>© {new Date().getFullYear()} Atelier Non Vanilla. Todos los derechos reservados.</p>
        <p className="tracking-[0.2em] uppercase">Hecho con sensibilidad</p>
      </div>
    </footer>
  );
}
