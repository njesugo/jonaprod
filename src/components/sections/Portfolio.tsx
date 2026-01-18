'use client';

import { motion } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '@/lib/constants';
import { StaggerContainer, StaggerItem } from '@/components/animations/AnimationWrapper';
import { Play, ExternalLink, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

export function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-32 bg-white">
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
            Startups Que J&apos;ai{' '}
            <span className="text-primary-500">Accompagnées</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-neutral-600">
            Des vidéos qui génèrent des résultats mesurables, pas juste des vues.
          </p>
        </motion.div>

        {/* Portfolio grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <StaggerItem key={index}>
              <motion.div
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-200 hover:border-primary-300 transition-all duration-500 hover:shadow-2xl">
                  {/* Video thumbnail/player */}
                  <div className="aspect-video relative bg-gradient-to-br from-neutral-800 to-neutral-900 overflow-hidden">
                    {/* Gradient overlay based on index */}
                    <div 
                      className={`absolute inset-0 opacity-60 transition-opacity duration-300 ${
                        index % 3 === 0 
                          ? 'bg-gradient-to-br from-primary-600/40 to-indigo-600/40' 
                          : index % 3 === 1 
                            ? 'bg-gradient-to-br from-violet-600/40 to-purple-600/40'
                            : 'bg-gradient-to-br from-blue-600/40 to-cyan-600/40'
                      }`}
                    />

                    {/* Grid pattern */}
                    <div 
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                      }}
                    />

                    {/* Category badge */}
                    <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-neutral-800">
                      {item.category}
                    </div>

                    {/* Result badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ 
                        opacity: hoveredIndex === index ? 1 : 0, 
                        scale: hoveredIndex === index ? 1 : 0.8 
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold"
                    >
                      {item.result}
                    </motion.div>

                    {/* Play button */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0.7 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer group-hover:bg-primary-500 transition-colors duration-300"
                      >
                        <Play 
                          className="w-6 h-6 text-primary-500 group-hover:text-white ml-0.5 transition-colors duration-300" 
                          fill="currentColor"
                        />
                      </motion.div>
                    </motion.div>

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 bg-white">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-medium text-neutral-900 text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-neutral-600">
                          {item.description}
                        </p>
                      </div>
                      <motion.div
                        animate={{ 
                          x: hoveredIndex === index ? 0 : -5,
                          opacity: hoveredIndex === index ? 1 : 0 
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowUpRight className="w-5 h-5 text-primary-500" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 lg:mt-16 text-center"
        >
          <p className="text-neutral-600 mb-4">
            Vous voulez voir plus d&apos;exemples ou discuter de votre projet ?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            Réserver un appel stratégique
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
