import AnimatedBackground from './components/AnimatedBackground';
import ScrollIndicator from './components/ScrollIndicator';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060614] relative">
      {/* Global living background — sits behind everything */}
      <AnimatedBackground />

      {/* Journey progress — fixed right side */}
      <ScrollIndicator />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
