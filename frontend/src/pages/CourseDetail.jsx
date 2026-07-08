import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, FileText, HelpCircle, CheckCircle, Clock, BookOpen, ArrowLeft, Loader2 } from 'lucide-react';
import apiClient from '../api/client';
import { useAuth } from '../contexts/AuthContext';

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await apiClient.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEnrolling(true);
    try {
      await apiClient.post(`/courses/${id}/enroll`);
      // Reload course to get updated enrollment status
      const res = await apiClient.get(`/courses/${id}`);
      setCourse(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse-glow w-12 h-12 rounded-full bg-supernova"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Course not found</h2>
        <Link to="/courses" className="text-supernova">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/courses" className="inline-flex items-center text-sm text-text-muted hover:text-white mb-6 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Details & Curriculum */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="text-sm font-medium text-supernova uppercase tracking-wider mb-2">{course.category}</div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">{course.title}</h1>
            <p className="text-lg text-text-secondary leading-relaxed mb-6">
              {course.description}
            </p>
            <div className="flex items-center flex-wrap gap-4 text-sm text-text-secondary">
              <span className="flex items-center bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                <span className="capitalize">{course.difficulty}</span>
              </span>
              <span className="flex items-center">
                <BookOpen size={16} className="mr-2" />
                {course.sections?.reduce((acc, s) => acc + s.lectures.length, 0)} Lectures
              </span>
              <span className="flex items-center">
                Instructor: <span className="text-white font-medium ml-1">{course.instructor_name}</span>
              </span>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6">Course Curriculum</h2>
            <div className="space-y-4">
              {course.sections?.map((section, sIdx) => (
                <div key={section.id} className="border border-white/10 rounded-lg overflow-hidden bg-white/[0.02]">
                  <div className="px-5 py-4 bg-white/[0.03] font-medium border-b border-white/5 flex justify-between items-center">
                    <span>Section {sIdx + 1}: {section.title}</span>
                    <span className="text-xs text-text-muted">{section.lectures.length} lectures</span>
                  </div>
                  <div className="divide-y divide-white/5">
                    {section.lectures.map((lecture, lIdx) => {
                      const isCompleted = course.completed_lectures?.includes(lecture.id);
                      return (
                        <div key={lecture.id} className="px-5 py-3 flex items-start">
                          <div className="mt-1 mr-3 text-text-muted">
                            {lecture.type === 'video' ? <Play size={16} /> : 
                             lecture.type === 'quiz' ? <HelpCircle size={16} /> : 
                             <FileText size={16} />}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isCompleted ? 'text-text-muted line-through' : 'text-white'}`}>
                              {lIdx + 1}. {lecture.title}
                            </p>
                          </div>
                          {isCompleted && <CheckCircle size={16} className="text-green-400 shrink-0 ml-3" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Action Card */}
        <div>
          <div className="glass-card sticky top-6 overflow-hidden">
            <div className="h-48 relative">
              <img 
                src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'} 
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030305] to-transparent"></div>
            </div>
            
            <div className="p-6">
              {course.is_enrolled ? (
                <>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary">Your Progress</span>
                      <span className="text-white font-medium">{course.progress_percent}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-supernova to-nebula"
                        style={{ width: `${course.progress_percent}%` }}
                      ></div>
                    </div>
                  </div>
                  <Link 
                    to={`/courses/${course.id}/learn`}
                    className="btn-primary w-full text-center block"
                  >
                    Continue Learning
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-2xl font-bold mb-6">Free Access</p>
                  <button 
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="btn-primary w-full flex justify-center items-center"
                  >
                    {enrolling ? <Loader2 size={20} className="animate-spin" /> : 'Enroll Now'}
                  </button>
                  <p className="text-xs text-center text-text-muted mt-4">
                    Full lifetime access included with your AI-SOS account.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
