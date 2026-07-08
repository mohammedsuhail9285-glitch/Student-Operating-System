import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Book, Clock, Star, PlayCircle } from 'lucide-react';
import apiClient from '../api/client';

export default function CourseCatalog() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Programming', 'Computer Science', 'AI/ML', 'Web Development', 'School', 'Skills'];

  useEffect(() => {
    fetchCourses();
  }, [category, search]); // Note: normally we'd debounce search

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/courses', { params: { category, search } });
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (diff) => {
    switch(diff) {
      case 'beginner': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'intermediate': return 'text-supernova bg-supernova/10 border-supernova/20';
      case 'advanced': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-white bg-white/10 border-white/20';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-heading font-bold mb-4">Course Catalog</h1>
        <p className="text-text-secondary">Discover structured learning paths designed for your persona. From school subjects to advanced technical skills.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-glass w-full pl-10"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide hide-scrollbar">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                category === c 
                  ? 'bg-white text-black font-semibold' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 text-text-secondary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-pulse-glow w-10 h-10 rounded-full bg-supernova"></div>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <p className="text-text-secondary text-lg">No courses found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card flex flex-col overflow-hidden group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-semibold border ${getDifficultyColor(course.difficulty)} capitalize backdrop-blur-md`}>
                  {course.difficulty}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs font-medium text-supernova mb-2 uppercase tracking-wider">{course.category}</div>
                <h3 className="text-xl font-bold text-white mb-2 leading-tight">{course.title}</h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2 flex-1">{course.description}</p>
                
                <div className="flex items-center text-xs text-text-muted space-x-4 mb-4">
                  <div className="flex items-center"><Book size={14} className="mr-1" /> {course.lecture_count} lectures</div>
                  <div className="flex items-center"><Clock size={14} className="mr-1" /> Self-paced</div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{course.instructor_name}</span>
                  <Link 
                    to={`/courses/${course.id}`}
                    className="flex items-center space-x-1 text-sm font-medium text-supernova hover:text-white transition-colors"
                  >
                    <span>View</span>
                    <PlayCircle size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
