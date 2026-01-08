import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Hero from './components/Hero';
import GlobeViz from './components/GlobeViz';
import DataSection from './components/DataSection';

function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} style={{ position: 'relative', background: 'transparent' }}>
      
      {/* Background Globe Layer */}
      <GlobeViz scrollYProgress={scrollYProgress} />

      {/* Content Layer */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <div style={{ height: '20vh' }} /> {/* Spacer */}
        <DataSection />
        <div style={{ height: '50vh' }}>
            <footer style={{ 
                textAlign: 'center', 
                padding: '50px', 
                color: '#444', 
                borderTop: '1px solid #111' 
            }}>
                Delivery Beta © 2026. Data is beautiful.
            </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
