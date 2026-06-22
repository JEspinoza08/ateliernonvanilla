import { useEffect, useState } from "react";
const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#atelier", label: "Atelier" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#galeria", label: "Galería" },
  { href: "#citas", label: "Citas" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 grid grid-cols-[auto_1fr_auto] items-center gap-6">
        <a href="#inicio" className="flex items-center gap-3 min-w-0">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 font-serif text-lg text-ink shrink-0">NV</span>
          <span className="hidden sm:block font-serif text-lg tracking-[0.18em] uppercase text-ink truncate">
            Non Vanilla
          </span>
        </a>

        <nav className="hidden lg:flex items-center justify-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] uppercase tracking-[0.28em] text-ink/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a href="#citas" className="hidden md:inline-block btn-gold !py-3 !px-6 !text-[10px]">
            Agendar cita
          </a>
          <button
            aria-label="Menu"
            className="lg:hidden w-10 h-10 grid place-items-center"
            onClick={() => setOpen(!open)}
          >
            <span className="relative block w-5 h-[1px] bg-ink before:content-[''] before:absolute before:w-5 before:h-[1px] before:bg-ink before:-translate-y-2 after:content-[''] after:absolute after:w-5 after:h-[1px] after:bg-ink after:translate-y-2" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-ivory border-t border-border">
          <nav className="px-6 py-8 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.28em] text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <a href="#citas" onClick={() => setOpen(false)} className="btn-gold mt-4 text-center">
              Agendar cita
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
