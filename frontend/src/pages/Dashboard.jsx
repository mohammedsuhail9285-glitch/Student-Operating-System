import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Video, BookOpen, FileText, Map, GraduationCap, PlayCircle, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import apiClient from '../api/client';
import EnergyOrb from '../components/EnergyOrb';

const iconMap = {
  Video: Video,
  BookOpen: BookOpen,
  FileText: FileText,
  Map: Map,
  GraduationCap: GraduationCap
};

export default function Dashboard() {
  const { profile } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await apiClient.get('/dashboard');
        setData(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="animate-pulse-glow w-12 h-12 rounded-full bg-supernova"></div>
      </div>
    );
  }

  const { cards, enrolledCourses } = data || {};

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-supernova/10 rounded-full blur-[80px] -mr-20 -mt-20"></div>
        
        <div className="relative z-10">
          <p className="text-supernova font-medium mb-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'} 👋
          </h1>
          <p className="text-text-secondary">Ready to continue your learning journey today?</p>
        </div>
        
        <div className="hidden md:block relative z-10 w-32 h-32">
          <EnergyOrb color="supernova" size="lg" />
        </div>
      </div>

      {/* Quick Access Tools */}
      <div>
        <h2 className="text-2xl font-heading font-bold text-white mb-6">Your Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards?.map((card, idx) => {
            const Icon = iconMap[card.icon];
            const colorClass = card.color === 'supernova' ? 'supernova' : 
                               card.color === 'nebula' ? 'nebula' : 
                               card.color === 'stardust' ? 'stardust' : 'green-400';
            
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Link to={card.link} className="block h-full">
                  <div className={`glass-card-${card.color === 'green' ? 'default' : card.color} p-6 h-full flex flex-col hover:-translate-y-1 transition-transform duration-300`}>
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-4">
                      {Icon && <Icon className={`text-${colorClass}`} size={20} />}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                    <p className="text-text-secondary text-sm flex-1">{card.description}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Enrolled Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold text-white">Your Courses</h2>
          <Link to="/courses" className="text-sm font-medium text-supernova hover:text-white transition-colors">
            Browse Catalog &rarr;
          </Link>
        </div>
        
        {enrolledCourses && enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                className="glass-card flex flex-col overflow-hidden group"
              >
                <div className="h-40 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030305] to-transparent z-10"></div>
                  <img 
                    src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-4 right-4 z-20">
                    <h3 className="text-lg font-bold text-white leading-tight">{course.title}</h3>
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary">Overall Progress</span>
                      <span className="text-white font-medium">{course.progress_percent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-supernova to-nebula transition-all duration-1000"
                        style={{ width: `${course.progress_percent}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/courses/${course.id}/learn`}
                    className="mt-auto flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-supernova/20 hover:border-supernova/50 hover:text-supernova transition-all"
                  >
                    <PlayCircle size={18} />
                    <span className="font-medium text-sm">Continue Learning</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card border-dashed border-2 border-white/20 p-10 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <GraduationCap className="text-text-muted" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No courses yet</h3>
            <p className="text-text-secondary mb-6 max-w-md">
              You haven't enrolled in any courses. Explore our catalog to start learning.
            </p>
            <Link to="/courses" className="btn-primary">
              Explore Catalog
            </Link>
          </div>
        )}
      </div>

    </div>
  );
}