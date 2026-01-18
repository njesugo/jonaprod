'use client';

import { motion } from 'framer-motion';
import { BookingButton } from '@/components/ui/Button';
import { PACKAGE_VIDEOS, PACKAGE_BONUSES } from '@/lib/constants';
import { Check, Sparkles, Shield, Clock } from 'lucide-react';

export function Solution() {
  return (
    <section id="solution" className="py-16 sm:py-20 lg:py-32 bg-gradient-to-b from-white via-primary-50/20 to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-neutral-900 tracking-[-0.02em] leading-[1.1]">
            Le Pack Vidéo{' '}
            <span className="text-primary-500">Levée & Acquisition</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-neutral-600 leading-relaxed">
            3 vidéos stratégiques qui travaillent pour vous 24/7. 
            Livrées en 3 semaines. Garantie ROI ou remboursé.
          </p>
        </motion.div>

        {/* Pricing card */}
        <motion.div
          className="mt-12 lg:mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative bg-white rounded-2xl lg:rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="p-6 sm:p-8 lg:p-12">
              {/* Pricing */}
              <div className="text-center pb-8 sm:pb-10 border-b border-neutral-200">
                {/* Badge au-dessus du prix */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-primary-500 text-white text-xs sm:text-sm font-semibold rounded-full shadow-lg">
                    3 places/mois uniquement
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-2 sm:gap-3 flex-wrap">
                  <span className="text-xl sm:text-2xl lg:text-3xl text-neutral-400 line-through font-medium">
                    8 500€
                  </span>
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900">
                    2 997€
                  </span>
                </div>
                <p className="mt-3 text-base sm:text-lg text-neutral-600">
                  Investissement unique - Pas d&apos;abonnement
                </p>
              </div>

              {/* Features list */}
              <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
                {/* Main videos */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-neutral-900">
                    Les 3 Vidéos Stratégiques
                  </h4>

                  {PACKAGE_VIDEOS.map((video, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex gap-3 sm:gap-4"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-neutral-900">{video.title}</p>
                        <p className="text-sm text-neutral-600">{video.usage}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-neutral-200" />

                {/* Bonus features */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-neutral-900 font-display flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    Bonus Inclus
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {PACKAGE_BONUSES.map((bonus, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="flex gap-3"
                      >
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900 text-sm">{bonus.title}</p>
                          <p className="text-xs text-neutral-500">{bonus.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <BookingButton size="lg" className="mt-8 sm:mt-10 w-full">
                Réserver Mon Appel Stratégique (30 min)
              </BookingButton>

              {/* Trust elements */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>Garantie 60 jours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span>Livré en 3 semaines</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Guarantee section */}
        <motion.div
          className="mt-10 lg:mt-12 max-w-3xl mx-auto p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Decorative */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-50" />

          <div className="relative text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4"
            >
              <Shield className="w-8 h-8 text-green-600" />
            </motion.div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-neutral-900">
              Garantie &quot;Sans Risque&quot; 60 Jours
            </h3>

            <div className="mt-4 text-base sm:text-lg text-neutral-700 leading-relaxed space-y-3">
              <p>
                Si dans les 60 jours vos vidéos ne génèrent pas <strong>au minimum</strong>:
              </p>
              <ul className="space-y-2 text-left max-w-xl mx-auto">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>2 RDV investisseurs qualifiés OU</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>+15% taux de conversion page principale OU</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>5 demandes de démo supplémentaires</span>
                </li>
              </ul>
              <p className="pt-4 font-semibold text-neutral-900 text-lg">
                → Remboursement intégral ET vous gardez les vidéos.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
