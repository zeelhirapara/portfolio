import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import About from './components/About';
import Skills from './components/Skills';
import Work from './components/Work';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'clip', background: 'var(--background)', color: 'var(--foreground)' }}>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Skills />
      <Work />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
