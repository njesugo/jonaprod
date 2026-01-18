import { Header, Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Solution } from '@/components/sections/Solution';
import { Portfolio } from '@/components/sections/Portfolio';
import { Process } from '@/components/sections/Process';
import { WhyUs } from '@/components/sections/WhyUs';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA, Footer } from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Portfolio />
        <Process />
        <WhyUs />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
