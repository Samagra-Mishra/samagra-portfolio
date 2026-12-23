import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWidgets } from '@/components/layout/FloatingWidgets';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Impact } from '@/components/sections/Impact';
import { Experience } from '@/components/sections/Experience';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Skills } from '@/components/sections/Skills';
import { Education } from '@/components/sections/Education';
import { Philosophy } from '@/components/sections/Philosophy';
import { Contact } from '@/components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Impact />
        <Experience />
        <CaseStudies />
        <Skills />
        <Education />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}

export default App;
