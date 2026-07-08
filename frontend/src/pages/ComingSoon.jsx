import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-12 flex flex-col items-center w-full"
      >
        <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,69,0,0.1)] relative">
          <Rocket size={40} className="text-supernova relative z-10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-supernova to-nebula opacity-20 blur-md rounded-2xl"></div>
        </div>
        
        <h1 className="text-3xl font-heading font-bold mb-3 gradient-text">Coming Soon</h1>
        <p className="text-text-secondary mb-8 leading-relaxed">
          This feature is currently under development as part of Phase 2. We're working hard to bring you the best experience possible!
        </p>
        
        <Link to="/dashboard" className="btn-primary w-full max-w-[200px] text-center">
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
