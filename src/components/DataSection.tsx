import { motion } from 'framer-motion';
import { TrendingUp, Package, Users, Globe2 } from 'lucide-react';

const Card = ({ title, value, sub, icon: Icon, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay }}
    style={{
      background: 'rgba(255,255,255,0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.05)',
      padding: '30px',
      borderRadius: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      flex: 1,
      minWidth: '280px'
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
      <h3 style={{ margin: 0, fontSize: '1rem', color: '#888' }}>{title}</h3>
      <Icon size={20} color="#444" />
    </div>
    <div style={{ fontSize: '2.5rem', fontWeight: 600, color: '#fff' }}>{value}</div>
    <div style={{ fontSize: '0.9rem', color: '#00cc88' }}>{sub}</div>
  </motion.div>
);

const DataSection = () => {
  return (
    <section style={{
      position: 'relative',
      zIndex: 1,
      padding: '100px 20px',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
            fontSize: '3rem',
            textAlign: 'left',
            marginBottom: '60px',
            maxWidth: '600px',
            lineHeight: 1.1
        }}
      >
        Real-time intelligence across 190+ countries.
      </motion.h2>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <Card 
            title="Global Orders" 
            value="8,492" 
            sub="+12% vs last hour" 
            icon={Package} 
            delay={0.1} 
        />
        <Card 
            title="Avg. Freight Cost" 
            value="$4.20/kg" 
            sub="-0.5% stable" 
            icon={TrendingUp} 
            delay={0.2} 
        />
        <Card 
            title="Active Couriers" 
            value="1,240" 
            sub="Currently airborne" 
            icon={Users} 
            delay={0.3} 
        />
         <Card 
            title="Route Efficiency" 
            value="98.4%" 
            sub="Optimal routing" 
            icon={Globe2} 
            delay={0.4} 
        />
      </div>

      <div style={{ marginTop: '100px', display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            style={{ flex: 1, minWidth: '300px' }}
          >
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Precision Data</h3>
              <p style={{ color: '#aaa', lineHeight: 1.6 }}>
                  Our proprietary algorithms track every movement in the sky. from cargo hold capacity to fuel efficiency metrics, Delivery Beta provides the granular data needed for modern logistics.
              </p>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             style={{ 
                 flex: 1, 
                 height: '300px', 
                 background: 'linear-gradient(45deg, #111, #222)', 
                 borderRadius: '20px',
                 border: '1px solid rgba(255,255,255,0.1)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 color: '#444',
                 minWidth: '300px'
             }}
          >
              [Live Map Visualization Placeholder]
          </motion.div>
      </div>
    </section>
  );
};

export default DataSection;
