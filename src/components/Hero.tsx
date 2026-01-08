import { motion } from 'framer-motion';
import { Button } from './Button';
import { ArrowRight, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-medium text-blue-200 tracking-wide uppercase">AI Automation 2.0</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-8"
        >
          Automate the<br />Impossible. Met Jelle. (mistah lee)
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We build autonomous AI agents that handle your most complex enterprise workflows. 
          Scale your operations without scaling your headcount.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button className="w-full sm:w-auto">
            Start Automating <ArrowRight size={18} />
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto">
            <Play size={16} className="fill-current" /> Watch Log
          </Button>
        </motion.div>

        {/* Dashboard Preview / Abstract Visual */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 relative w-full max-w-5xl mx-auto aspect-[16/9] rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden shadow-2xl"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10" />
            <div className="absolute top-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            {/* Abstract UI representation */}
            <div className="p-8 grid grid-cols-3 gap-6 h-full opacity-50">
                <div className="col-span-1 rounded-lg bg-white/5 border border-white/5" />
                <div className="col-span-2 grid grid-rows-2 gap-6">
                    <div className="rounded-lg bg-white/5 border border-white/5" />
                    <div className="rounded-lg bg-white/5 border border-white/5" />
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};
