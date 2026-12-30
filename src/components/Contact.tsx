import { useState } from 'react';
import type { FormEvent } from 'react';
import Reveal from './Reveal';
import { Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const cities = ['Rabat', 'Casablanca', 'Marrakech', 'Tanger', 'Autre ville'];
const projectTypes = [
  'Peinture intérieure',
  'Peinture extérieure / façade',
  'Peinture décorative (Stucco, Tadelakt...)',
  'Revêtement époxy sol',
  'Boiserie & ferronnerie',
  'Autre projet',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: cities[0],
    project_type: projectTypes[0],
    surface_m2: '',
    message: '',
  });

  const update = (field: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('quote_requests').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city,
      project_type: form.project_type,
      surface_m2: form.surface_m2 ? Number(form.surface_m2) : null,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <section id="contact" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-copper">
                Contact & Devis gratuit
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold text-charcoal sm:text-5xl">
                Parlez-nous de votre projet
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
                Remplissez le formulaire et notre équipe vous rappelle avec une
                proposition claire et détaillée, sans engagement. Vous pouvez
                aussi nous joindre directement sur WhatsApp.
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-copper">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-charcoal">
                      Lun — Sam : 8h00 — 18h00
                    </h4>
                    <p className="text-sm text-charcoal/60">
                      Réponse sous 24h, devis gratuit et sans engagement.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-copper">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-charcoal">Zones desservies</h4>
                    <p className="text-sm text-charcoal/60">
                      Rabat — Casablanca — Marrakech — Tanger
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-copper">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-charcoal">06 57 41 99 96</h4>
                    <p className="text-sm text-charcoal/60">
                      Appel ou WhatsApp — peinture.couleurs.maroc@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-charcoal/5 sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">
                    Merci {form.name.split(' ')[0]} !
                  </h3>
                  <p className="mt-3 max-w-sm text-charcoal/70">
                    Votre demande de devis a bien été envoyée. Notre équipe vous
                    contacte très rapidement, généralement sous 24h.
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setForm({
                        name: '',
                        phone: '',
                        city: cities[0],
                        project_type: projectTypes[0],
                        surface_m2: '',
                        message: '',
                      });
                    }}
                    className="mt-8 rounded-full border border-charcoal/20 px-6 py-3 text-sm font-bold text-charcoal transition-colors hover:border-gold hover:text-copper"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-2xl font-bold text-charcoal">
                    Demande de devis gratuit
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-charcoal">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Votre nom"
                        className="w-full rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-charcoal">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        placeholder="+212 6 XX XX XX XX"
                        className="w-full rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-charcoal">
                        Ville *
                      </label>
                      <select
                        value={form.city}
                        onChange={(e) => update('city', e.target.value)}
                        className="w-full rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors focus:border-gold focus:bg-white"
                      >
                        {cities.map((city) => (
                          <option key={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-bold text-charcoal">
                        Type de projet *
                      </label>
                      <select
                        value={form.project_type}
                        onChange={(e) => update('project_type', e.target.value)}
                        className="w-full rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors focus:border-gold focus:bg-white"
                      >
                        {projectTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-charcoal">
                      Surface en m²
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.surface_m2}
                      onChange={(e) => update('surface_m2', e.target.value)}
                      placeholder="Ex. : 120"
                      className="w-full rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-charcoal">
                      Votre message (facultatif)
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder="Décrivez votre projet en quelques mots..."
                      className="w-full resize-none rounded-xl border border-charcoal/15 bg-cream/60 px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold focus:bg-white"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      Une erreur est survenue. Réessayez ou contactez-nous
                      directement sur WhatsApp.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-copper px-8 py-4 text-base font-bold text-charcoal shadow-lg shadow-copper/25 transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      'Envoi en cours...'
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Envoyer ma demande
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-charcoal/50">
                    Gratuit, sans engagement. Vos informations restent
                    confidentielles.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
