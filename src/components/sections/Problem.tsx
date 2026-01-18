'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { PAIN_POINTS } from '@/lib/constants';
import { StaggerContainer, StaggerItem } from '@/components/animations/AnimationWrapper';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { TrendingDown, Users, FileX, Video } from 'lucide-react';

const icons = [FileX, TrendingDown, Users, Video];

export function Problem() {
  return (
    <section id="problem" className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="error">Le Problème Que Vous Rencontrez</Badge>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-medium text-neutral-900 tracking-[-0.02em] leading-[1.1]">
            Pourquoi Votre Startup Perd des Deals{' '}
            <span className="text-red-600">Chaque Semaine</span>
          </h2>
        </motion.div>

        {/* Pain points grid */}
        <StaggerContainer className="mt-12 lg:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
          {PAIN_POINTS.map((point, index) => {
            const Icon = icons[index];
            return (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 hover:border-red-300 hover:shadow-xl transition-all duration-300"
                >
                  {/* Icon container */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-red-50 group-hover:bg-red-100 transition-colors">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 text-lg sm:text-xl font-medium text-neutral-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-neutral-600 leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Stat callout */}
        <motion.div
          className="mt-12 lg:mt-16 p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl border border-neutral-200 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Decorative element */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-100 rounded-full blur-3xl opacity-50" />
          
          <div className="relative text-center">
            <div className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900">
              <AnimatedCounter target={73} duration={2000} suffix="%" />
            </div>
            <p className="mt-4 text-lg sm:text-xl lg:text-2xl text-neutral-700 leading-relaxed max-w-2xl mx-auto">
              des investisseurs disent qu&apos;une vidéo pitch impacte{' '}
              <span className="font-medium text-neutral-900">directement</span> leur décision de financement.
            </p>
            <p className="mt-4 text-sm text-neutral-500">
              Source: PitchBook Research 2024
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
