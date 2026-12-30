import { ArrowRight, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden bg-charcoal"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/41491639/pexels-photo-41491639.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 pb-24 pt-36 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
            <Award className="h-4 w-4" />
            + 19 ans d'expérience • dont 5 ans à l'international
          </div>

          <h1 className="mt-8 font-display text-5xl font-bold leading-[1.1] text-cream sm:text-6xl lg:text-7xl">
            Des murs qui
            <br />
            <span className="bg-gradient-to-r from-gold-light via-gold to-copper bg-clip-text text-transparent">
              racontent votre
            </span>
            <br />
            histoire.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/80">
            L'alliance du savoir-faire artisanal marocain et des standards
            internationaux de finition pour sublimer vos villas, appartements
            et locaux professionnels.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-copper px-8 py-4 text-base font-bold text-charcoal shadow-xl shadow-copper/30 transition-transform hover:scale-105"
            >
              Demander un devis gratuit
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#realisations"
              className="inline-flex items-center rounded-full border border-cream/40 px-8 py-4 text-base font-bold text-cream transition-colors hover:border-gold hover:text-gold-light"
            >
              Découvrir nos réalisations
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-10 border-t border-cream/15 pt-8">
            {[
              { value: '19+', label: "Ans d'expérience" },
              { value: '1200+', label: 'Projets livrés' },
              { value: '4', label: 'Villes desservies' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-gold">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-medium text-cream/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/30 to-copper/20 blur-2xl" />
          <img
            src="https://images.pexels.com/photos/41491690/pexels-photo-41491690.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Salon moderne élégant avec finitions haut de gamme"
            className="relative w-full rounded-3xl object-cover shadow-2xl"
            style={{ aspectRatio: '4/5' }}
            loading="eager"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-cream p-6 shadow-2xl">
            <div className="text-3xl font-bold text-copper">100%</div>
            <div className="text-sm font-semibold text-charcoal">
              Finitions garanties
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
