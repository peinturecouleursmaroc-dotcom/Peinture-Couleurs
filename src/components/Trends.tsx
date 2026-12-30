import Reveal from './Reveal';
import { Sparkles } from 'lucide-react';

const palettes = [
  {
    name: 'Vert sauge & beige lin',
    hexes: ['#a8b5a0', '#d8cfc0', '#efe9df', '#6f7d68'],
    description:
      'La star des intérieurs marocains contemporains : apaisant, lumineux, parfait pour salons et chambres.',
  },
  {
    name: 'Terracotta & sable chaud',
    hexes: ['#c4795a', '#e0b18f', '#f2e3d3', '#8f5540'],
    description:
      'Un hommage aux riads de Marrakech, revisité avec des finitions mates ultra-douces.',
  },
  {
    name: 'Bleu Majorelle adouci',
    hexes: ['#5a7d9a', '#8fa9c0', '#dfe7ee', '#3d5a75'],
    description:
      'Pour les façades et les accents muraux qui apportent fraîcheur et caractère.',
  },
  {
    name: 'Blanc craie & touches cuivrées',
    hexes: ['#f5f1ea', '#ddd2c2', '#b9764a', '#8a8378'],
    description:
      'L’élégance intemporelle des finitions satinées rehaussée de détails métalliques.',
  },
];

const finishes = [
  {
    title: 'Finition mate profonde',
    text: 'Masque les imperfections, absorbe la lumière : idéale pour les grandes surfaces murales.',
  },
  {
    title: 'Finition satinée',
    text: 'Le juste équilibre entre éclat et sobriété, lavable : parfaite pour couloirs, cuisines et chambres d’enfants.',
  },
  {
    title: 'Effets décoratifs',
    text: 'Stucco, béton ciré, enduits à la chaux : de la matière et des reflets subtils qui font la différence.',
  },
];

export default function Trends() {
  return (
    <section id="tendances" className="bg-charcoal py-24 text-cream lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
              <Sparkles className="h-4 w-4" />
              Tendances 2027
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Les couleurs et finitions
              <br />
              qui vont marquer demain
            </h2>
            <p className="mt-6 text-lg text-cream/70">
              Nos experts veillent en permanence sur les tendances
              internationales pour vous proposer des palettes modernes et des
              finitions mates ou satinées à la pointe de la mode.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {palettes.map((palette, index) => (
            <Reveal key={palette.name} delay={index * 80}>
              <div className="h-full rounded-3xl border border-cream/10 bg-charcoal-soft p-8 transition-colors hover:border-gold/40">
                <div className="flex h-24 overflow-hidden rounded-2xl">
                  {palette.hexes.map((hex) => (
                    <div
                      key={hex}
                      className="flex-1 transition-transform duration-500 hover:flex-[1.5]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">
                  {palette.name}
                </h3>
                <p className="mt-2 leading-relaxed text-cream/70">
                  {palette.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {finishes.map((finish, index) => (
            <Reveal key={finish.title} delay={index * 80}>
              <div className="rounded-2xl bg-gradient-to-br from-gold/15 to-copper/10 p-7">
                <h4 className="font-display text-lg font-bold text-gold-light">
                  {finish.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  {finish.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
