import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Video, BookOpen, FileText, Map, ArrowRight } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';

export default function LandingPage() {
  const features = [
    {
      title: "School Students",
      description: "Find video solutions for any textbook question instantly.",
      icon: Video,
      color: "supernova"
    },
    {
      title: "College Students",
      description: "Study materials and notes tailored to your semester.",
      icon: BookOpen,
      color: "nebula"
    },
    {
      title: "Job Seekers",
      description: "AI-powered resume analysis & career guidance.",
      icon: FileText,
      color: "stardust"
    },
    {
      title: "Lifelong Learners",
      description: "Structured courses to master new skills at any age.",
      icon: Map,
      color: "green"
    }
  ];

  return (
    <div className="min-h-screen bg-[#030305] text-white overflow-hidden relative">
      <ParticleBackground />
      
      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-supernova to-nebula shadow-[0_0_15px_rgba(255,69,0,0.5)]"></div>
          <span className="text-xl font-heading font-bold tracking-wider">AI-SOS</span>
        </div>
        <div className="flex space-x-4">
          <Link to="/login" className="px-5 py-2 rounded-lg font-medium text-text-secondary hover:text-white transition-colors">
            Login
          </Link>
          <Link to="/signup" className="btn-primary">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-supernova">
            Phase 1 is Live 🚀
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
            Your AI-Powered <br />
            <span className="gradient-text">Student Operating System</span>
          </h1>
          <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
            One unified platform designed for school students, college students, job seekers, and lifelong learners.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/signup" className="btn-primary w-full sm:w-auto flex items-center justify-center group">
              <span>Start Learning Free</span>
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login" className="btn-secondary w-full sm:w-auto">
              Sign In
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              className={`glass-card-${feature.color} p-6 flex flex-col h-full hover:scale-105 transition-transform duration-300`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                <feature.icon className={`text-${feature.color === 'green' ? 'green-400' : feature.color}`} size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm flex-1">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
