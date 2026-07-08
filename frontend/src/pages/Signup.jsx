import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, AlertCircle, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ParticleBackground from '../components/ParticleBackground';

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    personas: []
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const personaOptions = [
    { id: 'school', label: 'School Student', emoji: '🎓' },
    { id: 'college', label: 'College Student', emoji: '🏫' },
    { id: 'jobseeker', label: 'Job Seeker', emoji: '💼' },
    { id: 'learner', label: 'Lifelong Learner', emoji: '📚' }
  ];

  const handleTogglePersona = (id) => {
    setFormData(prev => ({
      ...prev,
      personas: prev.personas.includes(id) 
        ? prev.personas.filter(p => p !== id)
        : [...prev.personas, id]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.personas.length === 0) {
      setError('Please select at least one persona');
      return;
    }
    
    setError('');
    setIsSubmitting(true);

    try {
      await signup({
        email: formData.email,
        password: formData.password,
        full_name: formData.fullName,
        personas: formData.personas
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white flex items-center justify-center p-4 py-12 relative overflow-hidden">
      <ParticleBackground />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card-nebula p-8 max-w-lg w-full relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-supernova to-nebula shadow-[0_0_15px_rgba(255,69,0,0.5)] mx-auto mb-4"></div>
          <h2 className="text-3xl font-heading font-bold mb-2">Create Account</h2>
          <p className="text-text-secondary text-sm">Join the AI-SOS platform</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start space-x-3 text-red-400">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                required
                className="input-glass w-full pl-10 py-3"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="input-glass w-full pl-10 py-3"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                minLength={6}
                className="input-glass w-full pl-10 py-3"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">Who are you? (Select all that apply)</label>
            <div className="grid grid-cols-2 gap-3">
              {personaOptions.map((persona) => {
                const isSelected = formData.personas.includes(persona.id);
                return (
                  <button
                    key={persona.id}
                    type="button"
                    onClick={() => handleTogglePersona(persona.id)}
                    className={`flex items-center p-3 rounded-lg border transition-all duration-200 text-left ${
                      isSelected 
                        ? 'bg-supernova/10 border-supernova shadow-[inset_0_0_15px_rgba(255,69,0,0.15)]' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex-1 flex items-center space-x-2">
                      <span className="text-xl">{persona.emoji}</span>
                      <span className="text-sm font-medium">{persona.label}</span>
                    </div>
                    {isSelected && <Check size={16} className="text-supernova ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full py-3 flex items-center justify-center space-x-2 mt-8"
          >
            <span>{isSubmitting ? 'Creating Account...' : 'Create Account'}</span>
            {!isSubmitting && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="text-supernova hover:text-white transition-colors font-medium">
            Sign in here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
