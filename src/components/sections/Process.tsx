'use client';

import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/constants';
import { StaggerContainer, StaggerItem } from '@/components/animations/AnimationWrapper';
import { Phone, FileText, Video, Package, ArrowRight } from 'lucide-react';

const icons = [Phone, FileText, Video, Package];

export function Process() {
  return (
    <section id="process" className="py-16 sm:py-20 lg:py-32 bg-gradient-to-b from-neutral-50 to-white">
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
            De l&apos;Appel à la{' '}
            <span className="text-primary-500">Livraison</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-neutral-600">
            Un processus simple et transparent. 3 semaines pour transformer votre communication.
          </p>
        </motion.div>

        {/* Process steps */}
        <StaggerContainer className="relative">
          {/* Connection line - desktop only */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = icons[index];
              return (
                <StaggerItem key={index}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="relative bg-white rounded-2xl p-6 lg:p-8 border border-neutral-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* Step number */}
                    <div className="absolute -top-4 left-6 lg:left-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1, type: "spring" }}
                        className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
                      >
                        {step.number}
                      </motion.div>
                    </div>

                    {/* Icon */}
                    <div className="mt-4 w-14 h-14 rounded-xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-7 h-7 text-primary-600" />
                    </div>

                    {/* Content */}
                    <h3 className="mt-5 text-lg sm:text-xl font-medium text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
                      {step.description}
                    </p>

                    {/* Duration badge */}
                    <div className="mt-4 inline-flex items-center px-3 py-1 bg-neutral-100 rounded-full text-sm font-medium text-neutral-700">
                      {step.duration}
                    </div>

                    {/* Arrow indicator - desktop only */}
                    {index < PROCESS_STEPS.length - 1 && (
                      <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                        <div className="w-8 h-8 bg-white rounded-full border border-neutral-200 flex items-center justify-center shadow-sm">
                          <ArrowRight className="w-4 h-4 text-primary-500" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 lg:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary-50 border border-primary-100 rounded-full">
            <span className="text-2xl">⚡</span>
            <span className="text-primary-700 font-medium">
              Garantie de livraison en 3 semaines ou -20% sur le prix
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
