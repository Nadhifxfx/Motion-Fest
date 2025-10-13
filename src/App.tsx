import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import EventInfo from './components/EventInfo';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D1725] text-white">
      <Navigation isScrolled={isScrolled} />
      <Hero />
      <EventInfo />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
