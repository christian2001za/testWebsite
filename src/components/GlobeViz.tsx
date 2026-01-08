import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';

// Generate some fake flight data
const N_ARCS = 50;
const arcsData = [...Array(N_ARCS).keys()].map(() => ({
  startLat: (Math.random() - 0.5) * 180,
  startLng: (Math.random() - 0.5) * 360,
  endLat: (Math.random() - 0.5) * 180,
  endLng: (Math.random() - 0.5) * 360,
  color: ['#00FF88', '#0099FF', '#FF0055'][Math.round(Math.random() * 2)],
}));

interface GlobeVizProps {
  scrollYProgress: any;
}

const GlobeViz: React.FC<GlobeVizProps> = ({ scrollYProgress }) => {
  const globeEl = useRef<any>();
  // const [globeReady, setGlobeReady] = useState(false);

  // Responsive size
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Determine loading state or initial animations here if needed
    // setGlobeReady(true);
    
    // Auto-rotate
    if (globeEl.current) {
        globeEl.current.controls().autoRotate = true;
        globeEl.current.controls().autoRotateSpeed = 0.5;
        globeEl.current.pointOfView({ altitude: 2.5 });
    }
  }, []);
  
  // Use scroll progress to adjust altitude or camera position slightly
  // We can't easily drive the globe controls directly from framer-motion value without a subscriber
  // So we might use a requestAnimationFrame loop or just let it auto-rotate and maybe zoom out on scroll
  
  useEffect(() => {
     const unsubscribe = scrollYProgress.on("change", (latest: number) => {
         if (globeEl.current) {
             // Zoom out slightly as we scroll down? or move?
             // actually the user wants: "Dat je gaat scrollen naar beneden en dat die aardbol dan een beetje beweegt."
             // simple translation
             const newAlt = 2.5 + latest * 1.5; 
             globeEl.current.pointOfView({ altitude: newAlt }, 0); // 0ms transition for instant reaction
         }
     });
     return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100vh', 
        zIndex: 0,
        pointerEvents: 'none', // Allow scrolling over it
        opacity: 0.8 // slight dim
    }}>
      <Globe
        ref={globeEl}
        width={dimensions.width}
        height={dimensions.height}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="#050505"
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={() => Math.random()}
        arcDashGap={() => Math.random()}
        arcDashAnimateTime={() => Math.random() * 4000 + 500}
        arcStroke={0.5}
        atmosphereColor="#3a228a"
        atmosphereAltitude={0.25}
      />
    </div>
  );
};

export default GlobeViz;
