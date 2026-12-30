import { useState } from 'react';
import Reveal from './Reveal';
import { MapPin } from 'lucide-react';

type Category = 'Tous' | 'Villas' | 'Appartements' | 'Bureaux';

const filters: Category[] = ['Tous', 'Villas', 'Appartements', 'Bureaux'];

const projects: {
  title: string;
  city: string;
  category: Exclude<Category, 'Tous'>;
  image: string;
  details: string;
}[] = [
  {
    title: 'Villa panoramique',
    city: 'Rabat',
    category: 'Villas',
    image:
      'https://images.pexels.com/photos/12715490/pexels-photo-12715490.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Peinture intérieure complète + façade, 480 m²',
  },
  {
    title: 'Villa méditerranéenne',
    city: 'Tanger',
    category: 'Villas',
    image:
      'https://images.pexels.com/photos/33578799/pexels-photo-33578799.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Ravalement de façade + décorations Stucco, 620 m²',
  },
  {
    title: 'Salon vert sauge',
    city: 'Casablanca',
    category: 'Appartements',
    image:
      'https://images.pexels.com/photos/16102089/pexels-photo-16102089.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Finition mate haut de gamme, 140 m²',
  },
  {
    title: 'Résidence Les Jardins',
    city: 'Marrakech',
    category: 'Appartements',
    image:
      'https://images.pexels.com/photos/41491655/pexels-photo-41491655.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Peinture complète + boiserie, 110 m²',
  },
  {
    title: 'Siège de groupe corporate',
    city: 'Casablanca',
    category: 'Bureaux',
    image:
      'https://images.pexels.com/photos/7750095/pexels-photo-7750095.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Peinture + sols époxy, 1 200 m²',
  },
  {
    title: 'Espace de coworking',
    city: 'Rabat',
    category: 'Bureaux',
    image:
      'https://images.pexels.com/photos/9754795/pexels-photo-9754795.jpeg?auto=compress&cs=tinysrgb&w=900',
    details: 'Palettes contemporaines satinées, 750 m²',
  },
];

export default function Realisations() {
  const [active, setActive] = useState<Category>('Tous');

  const visible =
    active === 'Tous'
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="realisations" className="bg-cream-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-copper">
              Réalisations
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-charcoal sm:text-5xl">
              Nos derniers projets
            </h2>
            <p className="mt-6 text-lg text-charcoal/70">
              Villas, appartements et bureaux : chaque chantier est une
              signature. Découvrez quelques-unes de nos réalisations récentes à
              Rabat, Casablanca, Marrakech et Tanger.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                  active === filter
                    ? 'bg-charcoal text-cream shadow-lg'
                    : 'bg-white text-charcoal/70 hover:text-charcoal'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.title} delay={index * 60}>
              <article className="group relative h-80 cursor-pointer overflow-hidden rounded-3xl shadow-md transition-shadow hover:shadow-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <span className="rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-charcoal">
                    {project.category}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-cream/80">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.city} — {project.details}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
