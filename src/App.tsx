import { MotionConfig } from 'motion/react';
import { PageIntro } from './components/PageIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0F] text-[#F5F3F7]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F5F3F7] focus:text-[#0B0B0F] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Tactile film grain overlay */}
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-[70] opacity-70"
        />

        <PageIntro />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <MarqueeDivider />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Education />
        </main>

        <Contact />
      </div>
    </MotionConfig>
  );
}
