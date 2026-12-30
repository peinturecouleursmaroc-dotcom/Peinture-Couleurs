import Reveal from './Reveal';
import {
  Home,
  Palette,
  Building2,
  Layers,
  Armchair,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Peinture intérieure & extérieure',
    description:
      'Murs, plafonds, boiseries et façades : préparation soignée, enduits professionnels et finitions impeccables qui durent.',
    image:
      'https://images.pexels.com/photos/4981809/pexels-photo-4981809.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Palette,
    title: 'Peinture décorative',
    description:
      'Stucco, Khayal, Ambra, Tadelakt : les techniques décoratives marocaines et méditerranéennes exécutées par des artisans maîtres.',
    image:
      'https://images.pexels.com/photos/16102089/pexels-photo-16102089.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Building2,
    title: 'Ravalement de façades',
    description:
      'Nettoyage, réparation et revalorisation complète de vos façades avec peintures haute protection adaptées au climat marocain.',
    image:
      'https://images.pexels.com/photos/16808496/pexels-photo-16808496.png?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Layers,
    title: 'Revêtement époxy sol',
    description:
      'Sols époxy industriels et décoratifs : résistants, faciles d’entretien et esthétiques pour garages, entrepôts et showrooms.',
    image:
      'https://images.pexels.com/photos/8961732/pexels-photo-8961732.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Armchair,
    title: 'Boiserie & ferronnerie',
    description:
      'Mise en peinture de menuiseries, portes, escaliers et garde-corps : laques traditionnelles et finitions contemporaines.',
    image:
      'https://images.pexels.com/photos/35203563/pexels-photo-35203563.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-copper">
              Nos services
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-charcoal sm:text-5xl">
              Un savoir-faire complet,
              <br />
              du mur au détail
            </h2>
            <p className="mt-6 text-lg text-charcoal/70">
              De la simple mise en peinture aux décorations artisanales les plus
              raffinées, une seule équipe pour tous vos travaux de finition.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 80}>
              <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-charcoal shadow-lg">
                    <service.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl font-bold text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-charcoal/70">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-copper transition-colors hover:text-gold"
                  >
                    Demander un devis
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={400}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-charcoal p-8 text-cream">
              <div>
                <h3 className="font-display text-2xl font-bold">
                  Un projet sur mesure ?
                </h3>
                <p className="mt-3 text-cream/70">
                  Décrivez-nous votre projet en quelques clics et recevez une
                  proposition détaillée sous 24h.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-copper px-7 py-4 text-sm font-bold text-charcoal transition-transform hover:scale-105"
              >
                Obtenir mon devis gratuit
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
