'use client';

import { motion } from 'framer-motion';
import { WHY_US_REASONS } from '@/lib/constants';
import { StaggerContainer, StaggerItem } from '@/components/animations/AnimationWrapper';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { Target, Shield, Clock, Package } from 'lucide-react';

const iconMap = {
  target: Target,
  shield: Shield,
  clock: Clock,
  package: Package
};

export function WhyUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-neutral-900 tracking-[-0.02em] leading-[1.1]">
            Pourquoi Travailler{' '}
            <span className="text-primary-500">Avec Moi</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-neutral-600">
            Pas un studio généraliste. Un spécialiste qui comprend les enjeux des startups B2B.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {WHY_US_REASONS.map((reason, index) => {
            const Icon = iconMap[reason.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-gradient-to-br from-white to-neutral-50 rounded-2xl p-6 sm:p-8 border border-neutral-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Background decoration */}
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

                  <div className="relative flex gap-5">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-100 group-hover:bg-primary-200 flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-7 h-7 text-primary-600" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium text-neutral-900">
                        {reason.title}
                      </h3>
                      <p className="mt-2 text-neutral-600 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 lg:mt-16"
        >
          <div className="bg-neutral-900 rounded-2xl p-6 sm:p-8 lg:p-10 text-center relative overflow-hidden">
            {/* Background pattern */}
            <div 
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
                <div>
                  <div className="text-4xl sm:text-5xl font-semibold text-white">
                    <AnimatedCounter target={50} duration={2000} suffix="+" />
                  </div>
                  <div className="mt-1 text-neutral-400 text-sm">Startups accompagnées</div>
                </div>
                <div className="w-px h-12 bg-neutral-700 hidden sm:block" />
                <div>
                  <div className="text-4xl sm:text-5xl font-semibold text-white">
                    <AnimatedCounter target={15} duration={2000} suffix="M€+" />
                  </div>
                  <div className="mt-1 text-neutral-400 text-sm">Levés par nos clients</div>
                </div>
                <div className="w-px h-12 bg-neutral-700 hidden sm:block" />
                <div>
                  <div className="text-4xl sm:text-5xl font-semibold text-white">
                    <AnimatedCounter target={100} duration={2000} suffix="%" />
                  </div>
                  <div className="mt-1 text-neutral-400 text-sm">Taux de satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
