# CLAUDE.md - Instructions Développement Landing Page Jona

## CONTEXTE DU PROJET

**Entreprise**: Jona  
**Activité**: Production vidéo stratégique pour startups B2B (levée de fonds & acquisition client)  
**Objectif**: Landing page de conversion pour générer des appels découverte avec des startups parisiennes (500K-5M€ CA)  
**Stack technique**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion  
**Inspiration design**: Evalyze, Sales@reelers.io, Reel.ai (modernité, animations fluides, minimalisme professionnel)

---

## ARCHITECTURE TECHNIQUE

### Stack Recommandée
```
- Next.js 14+ (App Router)
- TypeScript (strict mode)
- Tailwind CSS + Custom Design System
- Framer Motion (animations)
- React Hook Form + Zod (validation formulaire)
- Lucide React (icônes)
- next/font (optimization)
- Vercel pour déploiement
```

### Structure Projet
```
/app
  /page.tsx (landing page principale)
  /layout.tsx
  /globals.css
/components
  /ui
    /button.tsx
    /input.tsx
    /badge.tsx
  /sections
    /Hero.tsx
    /Problem.tsx
    /Solution.tsx
    /Portfolio.tsx
    /Process.tsx
    /WhyUs.tsx
    /FAQ.tsx
    /FinalCTA.tsx
  /animations
    /FadeIn.tsx
    /SlideIn.tsx
    /StaggerContainer.tsx
/lib
  /utils.ts
  /animations.ts
  /constants.ts
/public
  /videos
    /placeholder-pitch.mp4
    /placeholder-demo.mp4
    /placeholder-testimonial.mp4
  /images
```

---

## DESIGN SYSTEM

### Palette de Couleurs

```typescript
// tailwind.config.ts extension
const colors = {
  primary: {
    50: '#f5f7ff',
    100: '#ebf0ff',
    500: '#6366F1', // Indigo principal
    600: '#4F46E5',
    700: '#4338CA',
    900: '#312E81'
  },
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0A0A0A'
  },
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B'
}
```

### Typographie

```typescript
// Font configuration
import { Inter, Space_Grotesk } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap'
})

// Application:
// Body text: Inter
// Headings: Space Grotesk
```

**Hiérarchie Typographique**:
```css
H1: text-6xl lg:text-7xl font-bold tracking-tight (64px desktop, 40px mobile)
H2: text-5xl lg:text-6xl font-bold tracking-tight (48px desktop, 32px mobile)
H3: text-3xl lg:text-4xl font-semibold (32px desktop, 24px mobile)
H4: text-2xl lg:text-3xl font-semibold
Body Large: text-xl lg:text-2xl leading-relaxed
Body: text-base lg:text-lg leading-relaxed
Small: text-sm text-neutral-600
```

### Espacements & Layout

```typescript
// Container
const container = "max-w-7xl mx-auto px-6 lg:px-8"

// Section spacing
const sectionPadding = "py-20 lg:py-32"

// Grid gaps
const gridGap = "gap-8 lg:gap-12"
```

### Système de Grille

```css
/* 2 colonnes responsive */
grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20

/* 3 colonnes responsive */
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8

/* 4 colonnes responsive */
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6
```

---

## ANIMATIONS SYSTEM (Framer Motion)

### Animations Réutilisables

```typescript
// lib/animations.ts

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
}

export const slideInLeft = {
  initial: { opacity: 0, x: -32 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

export const slideInRight = {
  initial: { opacity: 0, x: 32 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
}
```

### Principes d'Animation

1. **Performance**: Utiliser transform et opacity uniquement (GPU accelerated)
2. **Subtilité**: Durées entre 0.3s et 0.6s maximum
3. **Easing**: easeOut pour entrées, easeInOut pour interactions
4. **Scroll animations**: useInView hook pour trigger au scroll
5. **Réduire motion**: Respecter prefers-reduced-motion

```typescript
// Hook personnalisé pour scroll animations
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function useScrollAnimation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once: true, 
    margin: "-100px" 
  })
  
  return { ref, isInView }
}
```

---

## STRUCTURE SECTIONS DÉTAILLÉE

### 1. HERO SECTION

**Objectif**: Capter l'attention et clarifier la proposition de valeur en moins de 3 secondes

**Layout**: Split 50/50 desktop, stack mobile, min-height viewport

**Composants**:

```typescript
// Hero.tsx structure

<section className="relative min-h-screen flex items-center bg-gradient-to-b from-white to-neutral-50">
  
  {/* Background decorative elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30" />
    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30" />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      
      {/* Left Column - Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        
        {/* Trust badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-neutral-200 shadow-sm">
          <div className="flex -space-x-2">
            {/* 3-4 avatar circles avec images placeholder */}
            <div className="w-8 h-8 rounded-full bg-neutral-300 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-neutral-300 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-neutral-300 border-2 border-white" />
          </div>
          <span className="text-sm font-medium text-neutral-700">
            Utilisé par 50+ startups parisiennes
          </span>
        </div>

        {/* Main heading */}
        <h1 className="mt-8 text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900">
          Transformez Votre Pitch en{' '}
          <span className="text-primary-500">Machine à Leads</span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-xl lg:text-2xl text-neutral-600 leading-relaxed">
          3 vidéos stratégiques pour startups B2B qui veulent lever ou scaler. 
          Garantie ROI ou remboursé. Livré en 3 semaines.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button className="group px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5">
            Réserver Mon Appel Stratégique
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
          
          <button className="px-8 py-4 bg-white border-2 border-neutral-300 rounded-xl font-semibold hover:border-neutral-400 hover:bg-neutral-50 transition-all duration-300">
            Voir le Portfolio
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold text-neutral-900">2,3x</div>
            <div className="mt-1 text-sm text-neutral-600">Plus de deals closés</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-neutral-900">-40%</div>
            <div className="mt-1 text-sm text-neutral-600">Cycle de vente</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-neutral-900">3 sem</div>
            <div className="mt-1 text-sm text-neutral-600">Livraison garantie</div>
          </div>
        </div>

      </motion.div>

      {/* Right Column - Video Showcase */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative"
      >
        
        {/* Video container with premium styling */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-neutral-900">
          
          {/* Aspect ratio 16:9 */}
          <div className="aspect-video bg-neutral-800">
            
            {/* Video placeholder ou vraie vidéo */}
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover"
              poster="/images/video-poster.jpg"
            >
              <source src="/videos/hero-showcase.mp4" type="video/mp4" />
            </video>

            {/* Play button overlay (optionnel, clickable pour modal) */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-primary-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>

          </div>

        </div>

        {/* Decorative floating elements */}
        <div className="absolute -z-10 -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full blur-2xl opacity-60" />
        <div className="absolute -z-10 -bottom-4 -left-4 w-32 h-32 bg-indigo-200 rounded-full blur-2xl opacity-60" />

      </motion.div>

    </div>
  </div>

</section>
```

**Points clés**:
- Utiliser Framer Motion pour animations d'entrée
- Gradient subtil en background
- CTAs contrastés (primaire + secondaire)
- Stats pour social proof immédiat
- Video avec poster image de qualité
- Decorative blobs pour depth visuel

---

### 2. PROBLEM SECTION

**Objectif**: Identifier les pain points pour créer urgence et connexion émotionnelle

**Layout**: Centré, max-width-5xl, background blanc

**Structure**:

```typescript
// Problem.tsx

<section className="py-20 lg:py-32 bg-white">
  <div className="max-w-5xl mx-auto px-6 lg:px-8">
    
    {/* Section header */}
    <motion.div 
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      
      {/* Badge */}
      <div className="inline-block px-4 py-2 rounded-full bg-red-50 border border-red-100 text-sm font-semibold text-red-700">
        Le Problème Que Vous Rencontrez
      </div>

      {/* Heading */}
      <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight">
        Pourquoi Votre Startup Perd des Deals{' '}
        <span className="text-red-600">Chaque Semaine</span>
      </h2>

    </motion.div>

    {/* Pain points grid */}
    <motion.div 
      className="mt-16 grid md:grid-cols-2 gap-6"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      
      {/* Card template pour chaque pain point */}
      {PAIN_POINTS.map((point, index) => (
        <motion.div
          key={index}
          variants={staggerItem}
          className="group p-8 rounded-2xl bg-white border border-neutral-200 hover:border-red-300 hover:shadow-xl transition-all duration-300"
        >
          
          {/* Icon container */}
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-red-50 group-hover:bg-red-100 transition-colors">
            <XMarkIcon className="w-6 h-6 text-red-600" />
          </div>

          {/* Content */}
          <h3 className="mt-4 text-xl font-semibold text-neutral-900">
            {point.title}
          </h3>
          <p className="mt-2 text-neutral-600 leading-relaxed">
            {point.description}
          </p>

        </motion.div>
      ))}

    </motion.div>

    {/* Stat callout */}
    <motion.div 
      className="mt-16 p-8 lg:p-10 bg-neutral-50 rounded-2xl border border-neutral-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="text-center">
        <p className="text-xl lg:text-2xl text-neutral-700 leading-relaxed">
          <span className="text-4xl lg:text-5xl font-bold text-neutral-900 block mb-2">73%</span>
          des investisseurs disent qu'une vidéo pitch impacte directement leur décision de financement.
        </p>
        <p className="mt-3 text-sm text-neutral-500">
          Source: PitchBook Research 2024
        </p>
      </div>
    </motion.div>

  </div>
</section>
```

**Pain Points Data** (à définir dans constants.ts):
```typescript
export const PAIN_POINTS = [
  {
    title: "Pitch deck qui n'engage pas",
    description: "Vos investisseurs décrochent après 2 slides. Votre vision ne passe pas à travers un PDF statique."
  },
  {
    title: "Site qui ne convertit pas",
    description: "1000 visiteurs par mois mais seulement 5 demandes de démo. Vos prospects ne comprennent pas votre valeur."
  },
  {
    title: "Commerciaux qui perdent du temps",
    description: "30 minutes à expliquer ce que vous faites lors de chaque call. Temps perdu, deals ratés."
  },
  {
    title: "Pas de contenu vidéo professionnel",
    description: "Vos concurrents ont des vidéos impactantes. Vous, juste du texte et des slides PowerPoint."
  }
]
```

**Animations**:
- Fade in pour header
- Stagger animation pour les cards (apparition progressive)
- Hover effects sur cards (shadow + border color)
- Fade in pour stat callout avec delay

---

### 3. SOLUTION SECTION (Offre Principale)

**Objectif**: Présenter le pack 3 vidéos avec pricing transparent et garantie

**Layout**: Centré, pricing card hero avec détails

**Structure**:

```typescript
// Solution.tsx

<section className="py-20 lg:py-32 bg-gradient-to-b from-white to-neutral-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    
    {/* Section header */}
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-5xl lg:text-6xl font-bold text-neutral-900">
        Le Pack Vidéo{' '}
        <span className="text-primary-500">Levée & Acquisition</span>
      </h2>
      <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
        3 vidéos stratégiques qui travaillent pour vous 24/7. 
        Livrées en 3 semaines. Garantie ROI ou remboursé.
      </p>
    </div>

    {/* Pricing card */}
    <motion.div 
      className="mt-16 max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      
      <div className="relative bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden">
        
        {/* Top badge */}
        <div className="absolute top-0 right-0 mt-6 mr-6">
          <div className="px-4 py-2 bg-primary-500 text-white text-sm font-semibold rounded-full shadow-lg">
            3 places/mois uniquement
          </div>
        </div>

        <div className="p-10 lg:p-12">
          
          {/* Pricing */}
          <div className="text-center pb-10 border-b border-neutral-200">
            <div className="flex items-baseline justify-center gap-3">
              <span className="text-2xl lg:text-3xl text-neutral-400 line-through font-medium">
                8 500€
              </span>
              <span className="text-6xl lg:text-7xl font-bold text-neutral-900">
                2 997€
              </span>
            </div>
            <p className="mt-3 text-lg text-neutral-600">
              Investissement unique - Pas d'abonnement
            </p>
          </div>

          {/* Features list */}
          <div className="mt-10 space-y-6">
            
            {/* Main videos */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-neutral-900">
                Les 3 Vidéos Stratégiques
              </h4>
              
              {PACKAGE_VIDEOS.map((video, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                    <CheckIcon className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">{video.title}</p>
                    <p className="text-sm text-neutral-600">{video.usage}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-neutral-200 pt-6" />

            {/* Bonus features */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-neutral-900">
                Bonus Inclus
              </h4>
              
              {PACKAGE_BONUSES.map((bonus, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                    <SparklesIcon className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">{bonus.title}</p>
                    <p className="text-sm text-neutral-600">{bonus.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* CTA */}
          <button className="mt-10 w-full py-5 bg-primary-500 text-white text-lg font-semibold rounded-xl hover:bg-primary-600 transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5">
            Réserver Mon Appel Stratégique (20 min)
          </button>

          {/* Trust elements */}
          <div className="mt-6 flex items-center justify-center gap-8 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-green-600" />
              <span>Garantie 60 jours</span>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-primary-600" />
              <span>Livré en 3 semaines</span>
            </div>
          </div>

        </div>

      </div>

    </motion.div>

    {/* Guarantee section */}
    <motion.div 
      className="mt-12 max-w-3xl mx-auto p-8 lg:p-10 bg-green-50 rounded-2xl border-2 border-green-200"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      
      <div className="text-center">
        
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <ShieldCheckIcon className="w-8 h-8 text-green-600" />
        </div>

        {/* Heading */}
        <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900">
          Garantie "Sans Risque" 60 Jours
        </h3>

        {/* Description */}
        <div className="mt-4 text-lg text-neutral-700 leading-relaxed space-y-2">
          <p>
            Si dans les 60 jours vos vidéos ne génèrent pas <strong>au minimum</strong>:
          </p>
          <ul className="space-y-1 text-left max-w-xl mx-auto">
            <li>• 2 RDV investisseurs qualifiés OU</li>
            <li>• +15% taux de conversion page principale OU</li>
            <li>• 5 demandes de démo supplémentaires</li>
          </ul>
          <p className="pt-4 font-semibold text-neutral-900">
            → Remboursement intégral ET vous gardez les vidéos.
          </p>
        </div>

      </div>

    </motion.div>

  </div>
</section>
```

**Constants Data**:
```typescript
export const PACKAGE_VIDEOS = [
  {
    title: "Vidéo 1: Pitch Investisseurs (90 sec)",
    usage: "Deck de présentation, email aux VCs, LinkedIn"
  },
  {
    title: "Vidéo 2: Démo Produit/Service (60 sec)",
    usage: "Page d'accueil, campagnes ads, séquences email"
  },
  {
    title: "Vidéo 3: Témoignage Client (45 sec)",
    usage: "Process de vente, réassurance, social proof"
  }
]

export const PACKAGE_BONUSES = [
  {
    title: "Stratégie pré-production (valeur 800€)",
    description: "60 min pour identifier VOS angles gagnants"
  },
  {
    title: "Formats multi-plateformes",
    description: "16:9, 1:1, 9:16 - Prêt à publier partout"
  },
  {
    title: "Sous-titres FR + EN brûlés",
    description: "Touchez investisseurs internationaux"
  },
  {
    title: "3 révisions par vidéo incluses",
    description: "Jusqu'à satisfaction complète"
  },
  {
    title: "Fichiers sources + droits complets",
    description: "Vous êtes propriétaire à 100%"
  }
]
```

---

### 4. PORTFOLIO SECTION

**Objectif**: Démontrer expertise avec exemples concrets (placeholders)

**Layout**: Grid 3 colonnes, cards interactives avec video previews

**Structure**:

```typescript
// Portfolio.tsx

<section className="py-20 lg:py-32 bg-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    
    {/* Header */}
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 className="text-5xl lg:text-6xl font-bold text-neutral-900">
        Startups Que J'ai{' '}
        <span className="text-primary-500">Accompagnées</span>
      </h2>
      <p className="mt-6 text-xl text-neutral-600">
        Des vidéos qui génèrent des résultats mesurables, pas juste des vues.
      </p>
    </div>

    {/* Portfolio grid */}
    <motion.div 
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
    >
      
      {PORTFOLIO_ITEMS.map((item, index) => (
        <motion.div
          key={index}
          variants={staggerItem}
          className="group"
        >
          
          <div className="relative overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-200 hover:border-primary-300 transition-all duration-300 hover:shadow-2xl">
            
            {/* Video thumbnail/player */}
            <div className="aspect-video relative bg-neutral-800">
              
              <video
                className="w-full h-full object-cover"
                poster={item.thumbnail}
                preload="none"
              >
                <source src={item.videoUrl} type="video/mp4" />
              </video>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="