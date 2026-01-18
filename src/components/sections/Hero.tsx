'use client';

import { motion } from 'framer-motion';
import { Button, BookingButton } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { HERO_STATS, NAV_LINKS } from '@/lib/constants';
import { Play, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCalendar } from '@/lib/CalendarContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openCalendar } = useCalendar();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="text-2xl font-semibold text-neutral-900">
            Jona
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-600 hover:text-neutral-900 transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Button size="md" onClick={openCalendar}>
              Réserver un Appel
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden py-4 border-t border-neutral-200"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button size="md" className="mt-4 w-full" onClick={() => { setMobileMenuOpen(false); openCalendar(); }}>
                Réserver un Appel
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 bg-gradient-to-b from-white via-primary-50/30 to-neutral-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-primary-200 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute bottom-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-200 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary-100 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Badge variant="default" className="gap-3">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">J</div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">M</div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">S</div>
                </div>
                <span className="text-sm font-medium text-neutral-700">
                  Utilisé par 50+ startups parisiennes
                </span>
              </Badge>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-neutral-900 leading-[1.1]"
            >
              Transformez Votre Pitch en{' '}
              <span className="text-primary-500">Machine à Leads</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 text-lg sm:text-xl text-neutral-500 leading-relaxed font-normal"
            >
              3 vidéos stratégiques pour startups B2B qui veulent lever ou scaler.{' '}
              <span className="font-medium text-neutral-700">Garantie ROI ou remboursé.</span> Livré en 3 semaines.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <BookingButton size="lg" className="w-full sm:w-auto" />

              <a href="#portfolio">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Play className="mr-2 w-5 h-5" />
                  Voir le Portfolio
                </Button>
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 grid grid-cols-3 gap-4 sm:gap-8"
            >
              {HERO_STATS.map((stat, index) => (
                <div key={index}>
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-neutral-900">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-neutral-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Video Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            {/* Video container with premium styling */}
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/50 bg-neutral-900 group">
              {/* Aspect ratio 16:9 */}
              <div className="aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 relative">
                {/* Video placeholder - showcasing visual content */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-indigo-600/20" />
                
                {/* Animated grid overlay */}
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }}
                />

                {/* Central content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-primary-500 ml-1" fill="currentColor" />
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="mt-4 text-sm sm:text-base font-medium text-white/80"
                  >
                    Voir un exemple de projet
                  </motion.p>
                </div>

                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-neutral-800">4K Ultra HD</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg"
                >
                  <span className="text-xs font-medium text-neutral-800">90 sec</span>
                </motion.div>
              </div>
            </div>

            {/* Decorative floating elements */}
            <motion.div
              animate={{ 
                y: [-5, 5, -5],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -z-10 -top-4 -right-4 w-20 sm:w-24 h-20 sm:h-24 bg-primary-300 rounded-2xl blur-xl opacity-60"
            />
            <motion.div
              animate={{ 
                y: [5, -5, 5],
                rotate: [0, -5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -z-10 -bottom-4 -left-4 w-28 sm:w-32 h-28 sm:h-32 bg-indigo-300 rounded-2xl blur-xl opacity-60"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-neutral-400 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-neutral-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
