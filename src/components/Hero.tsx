import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section style={{
      height: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      zIndex: 1, // Above globe
      color: 'white',
      pointerEvents: 'none' // Let clicks pass through if needed, but text needs interaction? user didn't ask for buttons yet.
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ textAlign: 'center' }}
      >
        <h1 style={{ 
            fontSize: '5rem', 
            fontWeight: 800, 
            letterSpacing: '-0.05em',
            margin: 0,
            background: 'linear-gradient(135deg, #fff 0%, #aaa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(255,255,255,0.1)'
        }}>
          Aviation Analytics
        </h1>
        <p style={{ 
            fontSize: '1.5rem', 
            color: '#888', 
            maxWidth: '600px', 
            margin: '20px auto 0',
            fontWeight: 300
        }}>
          Global Aviation Intelligence. Real-time. Precise.
        </p>
      </motion.div>
      
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
            position: 'absolute',
            bottom: '40px',
            opacity: 0.5
        }}
      >
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Scroll to Explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
