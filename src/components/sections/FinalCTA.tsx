'use client';

import { motion } from 'framer-motion';
import { BookingButton } from '@/components/ui/Button';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';

export function FinalCTA() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.15 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"
        />
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white tracking-[-0.02em] leading-[1.1]">
            Prêt à Transformer Votre{' '}
            <span className="text-primary-400">Communication</span> ?
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Réservez votre appel stratégique de 30 minutes. 
            On analysera ensemble vos objectifs et je vous montrerai comment atteindre vos résultats.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >
          <BookingButton size="lg" className="text-lg px-10 py-5" showIcon>
            Réserver Mon Appel Gratuit
          </BookingButton>

          <p className="mt-4 text-neutral-400 text-sm">
            Gratuit & sans engagement • 30 minutes • En visio
          </p>
        </motion.div>

        {/* Trust elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 lg:mt-16 flex flex-wrap items-center justify-center gap-6 lg:gap-12 text-sm text-neutral-400"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>3 places disponibles ce mois</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⭐ 5.0 sur 50+ avis</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🎯 Réponse sous 24h</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-neutral-950 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="/" className="text-2xl font-semibold text-white">
              Jona
            </a>
            <p className="mt-4 text-neutral-400 max-w-md leading-relaxed">
              Production vidéo stratégique pour startups B2B. 
              Transformez votre pitch en machine à leads.
            </p>

            {/* Social links */}
            <div className="mt-6 flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-neutral-800 hover:bg-neutral-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5 text-neutral-400" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-neutral-800 hover:bg-neutral-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5 text-neutral-400" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="mailto:jonaprod.art@gmail.com"
                  className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  jonaprod.art@gmail.com
                </a>
              </li>
              <li>
                <a 
                  href="tel:+33601895969"
                  className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  06 01 89 59 69
                </a>
              </li>
              <li className="flex items-center gap-2 text-neutral-400">
                <MapPin className="w-4 h-4" />
                Paris, France
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 text-sm">
              © {new Date().getFullYear()} Jona. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-neutral-500 hover:text-neutral-300 transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-neutral-500 hover:text-neutral-300 transition-colors">
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
