import { motion } from 'framer-motion';
import { Cpu, Globe, Zap, Shield } from 'lucide-react';

const features = [
  {
    title: "Autonomous Agents",
    description: "Self-learning bots that execute complex sequences.",
    icon: <Cpu className="w-6 h-6 text-blue-400" />,
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Global Scale",
    description: "Deploy instantly to 100+ regions.",
    icon: <Globe className="w-6 h-6 text-purple-400" />,
    colSpan: "col-span-1",
  },
  {
    title: "Real-time Execution",
    description: "Sub-millisecond latency for critical tasks.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    colSpan: "col-span-1",
  },
  {
    title: "Enterprise Security",
    description: "SOC2 Type II certified infrastructure.",
    icon: <Shield className="w-6 h-6 text-green-400" />,
    colSpan: "col-span-1 md:col-span-2",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold mb-6">Built for scale.</h2>
          <p className="text-gray-400 max-w-xl text-lg">
             Our infrastructure is designed to handle millions of operations per second with zero downtime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group ${feature.colSpan}`}
            >
              <div className="mb-6 p-3 rounded-lg bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
