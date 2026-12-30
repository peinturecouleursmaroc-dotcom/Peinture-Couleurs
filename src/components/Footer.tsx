import { Paintbrush, Phone, Mail, MapPin, Clock } from 'lucide-react';

const serviceLinks = [
  'Peinture intérieure & extérieure',
  'Peinture décorative',
  'Ravalement de façades',
  'Revêtement époxy sol',
  'Boiserie & ferronnerie',
];

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-16 text-cream">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-cream/10 pb-12 md:grid-cols-3">
          <div>
            <a href="#accueil" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-charcoal">
                <Paintbrush className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold">
                  Peintures &amp; Couleurs
                </span>
                <span className="block text-xs font-bold uppercase tracking-[0.25em] text-gold">
                  MAROC
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              +19 ans d'expérience, dont 5 ans à l'international. Le
              savoir-faire artisanal marocain aux standards internationaux de
              finition.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Nos services
            </h4>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-cream/70 transition-colors hover:text-gold-light"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Contact
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="tel:+212657419996"
                  className="transition-colors hover:text-gold-light"
                >
                  06 57 41 99 96
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="mailto:peinture.couleurs.maroc@gmail.com"
                  className="transition-colors hover:text-gold-light"
                >
                  peinture.couleurs.maroc@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                Rabat — Casablanca — Marrakech — Tanger
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                Lun — Sam : 8h00 — 18h00
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Peintures &amp; Couleurs MAROC. Tous
            droits réservés.
          </p>
          <p className="font-semibold uppercase tracking-[0.2em] text-cream/40">
            Devis gratuit — Réponse sous 24h
          </p>
        </div>
      </div>
    </footer>
  );
}
