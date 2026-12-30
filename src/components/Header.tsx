import { useEffect, useState } from 'react';
import { Menu, X, Paintbrush, Phone, Mail } from 'lucide-react';

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Nos services', href: '#services' },
  { label: 'Tendances 2027', href: '#tendances' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* Top bar with contact info — hides on scroll */}
      <div
        className={`overflow-hidden bg-charcoal text-cream transition-all duration-300 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4 py-2.5 text-xs font-semibold sm:px-6 lg:px-8">
          <a
            href="tel:+212657419996"
            className="flex items-center gap-1.5 transition-colors hover:text-gold-light"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            06 57 41 99 96
          </a>
          <a
            href="mailto:peinture.couleurs.maroc@gmail.com"
            className="hidden items-center gap-1.5 transition-colors hover:text-gold-light md:flex"
          >
            <Mail className="h-3.5 w-3.5 text-gold" />
            peinture.couleurs.maroc@gmail.com
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 shadow-lg shadow-charcoal/5 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#accueil" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-gold shadow-md">
              <Paintbrush className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span
                className={`block font-display text-lg font-bold tracking-tight transition-colors ${
                  scrolled ? 'text-charcoal' : 'text-cream'
                }`}
              >
                Peintures &amp; Couleurs
              </span>
              <span className="block text-xs font-bold uppercase tracking-[0.25em] text-gold">
                MAROC
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-gold ${
                  scrolled ? 'text-charcoal/80' : 'text-cream/90'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-gold to-copper px-6 py-3 text-sm font-bold text-charcoal shadow-lg shadow-copper/30 transition-transform hover:scale-105 hover:shadow-xl"
            >
              Devis gratuit
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className={`rounded-lg p-2 lg:hidden ${
              scrolled ? 'text-charcoal' : 'text-cream'
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-charcoal/10 bg-cream px-4 pb-6 pt-2 shadow-xl lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-charcoal hover:bg-cream-dark"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-gradient-to-r from-gold to-copper px-6 py-3 text-center text-sm font-bold text-charcoal"
          >
            Devis gratuit
          </a>
        </div>
      )}
    </header>
  );
}
