import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Play, FileText, ArrowLeft, Loader2, Menu } from 'lucide-react';
import apiClient from '../api/client';

export default function CourseLearning() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeLecture, setActiveLecture] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchCourseAndProgress();
  }, [id]);

  const fetchCourseAndProgress = async () => {
    try {
      const [courseRes, progressRes] = await Promise.all([
        apiClient.get(`/courses/${id}`),
        apiClient.get(`/courses/${id}/progress`)
      ]);
      
      const courseData = courseRes.data;
      setCourse(courseData);
      setProgress(progressRes.data);
      
      // Auto-select first lecture or first uncompleted lecture
      if (courseData.sections?.length > 0) {
        let selected = courseData.sections[0].lectures[0];
        
        // Try to find first uncompleted
        const completedIds = progressRes.data.filter(p => p.completed).map(p => p.lecture_id);
        for (const section of courseData.sections) {
          const uncompleted = section.lectures.find(l => !completedIds.includes(l.id));
          if (uncompleted) {
            selected = uncompleted;
            break;
          }
        }
        
        setActiveLecture(selected);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async () => {
    if (!activeLecture) return;
    try {
      await apiClient.post(`/courses/${id}/lectures/${activeLecture.id}/complete`);
      setProgress(prev => {
        const exists = prev.find(p => p.lecture_id === activeLecture.id);
        if (exists) {
          return prev.map(p => p.lecture_id === activeLecture.id ? { ...p, completed: true } : p);
        }
        return [...prev, { lecture_id: activeLecture.id, completed: true }];
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-pulse-glow w-12 h-12 rounded-full bg-supernova"></div>
      </div>
    );
  }

  if (!course) return <div>Course not found</div>;

  const isCompleted = progress.find(p => p.lecture_id === activeLecture?.id)?.completed;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] -mx-6 md:-mx-10 -my-6 md:-my-10">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-[#030305] overflow-y-auto">
        {/* Topbar */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#030305]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center">
            <Link to={`/courses/${id}`} className="p-2 hover:bg-white/10 rounded-lg mr-2 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="font-bold text-white truncate max-w-[200px] md:max-w-md">{course.title}</h1>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Player / Content */}
        <div className="flex-1 p-4 md:p-8 flex flex-col items-center">
          <div className="w-full max-w-4xl">
            <h2 className="text-2xl font-bold mb-6">{activeLecture?.title}</h2>
            
            <div className="glass-card overflow-hidden mb-6 aspect-video w-full flex items-center justify-center bg-black">
              {activeLecture?.type === 'video' ? (
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={`https://www.youtube.com/embed/${activeLecture.content}`} 
                  title={activeLecture.title} 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              ) : (
                <div className="p-8 prose prose-invert max-w-none w-full h-full overflow-y-auto">
                  {activeLecture?.content}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center bg-white/5 border border-white/10 p-4 rounded-xl">
              <div>
                <p className="text-sm text-text-secondary">Mark this lecture as complete to track your progress.</p>
              </div>
              <button 
                onClick={handleMarkComplete}
                className={`px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-green-400/20 text-green-400 border border-green-400/30' 
                    : 'bg-supernova hover:bg-supernova/90 text-white'
                }`}
              >
                {isCompleted && <CheckCircle size={18} />}
                <span>{isCompleted ? 'Completed' : 'Mark as Complete'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-full lg:w-80 border-l border-white/10 bg-[#050508] overflow-y-auto shrink-0 z-10 lg:relative absolute right-0 h-full`}>
        <div className="p-4 border-b border-white/10 sticky top-0 bg-[#050508]/90 backdrop-blur-md z-10 flex justify-between items-center">
          <h3 className="font-bold">Course Content</h3>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-text-muted">
             <ArrowLeft size={16}/>
          </button>
        </div>
        
        <div className="divide-y divide-white/5">
          {course.sections?.map((section, sIdx) => (
            <div key={section.id}>
              <div className="px-4 py-3 bg-white/[0.02] font-medium text-sm text-white/80">
                Section {sIdx + 1}: {section.title}
              </div>
              <div className="flex flex-col">
                {section.lectures.map((lecture, lIdx) => {
                  const isActive = activeLecture?.id === lecture.id;
                  const isDone = progress.find(p => p.lecture_id === lecture.id)?.completed;
                  
                  return (
                    <button
                      key={lecture.id}
                      onClick={() => setActiveLecture(lecture)}
                      className={`px-4 py-3 flex items-start text-left transition-colors ${
                        isActive ? 'bg-supernova/10 border-l-2 border-supernova' : 'hover:bg-white/5 border-l-2 border-transparent'
                      }`}
                    >
                      <div className={`mt-0.5 mr-3 shrink-0 ${isDone ? 'text-green-400' : isActive ? 'text-supernova' : 'text-text-muted'}`}>
                        {isDone ? <CheckCircle size={16} /> : 
                         lecture.type === 'video' ? <Play size={16} /> : 
                         <FileText size={16} />}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm leading-tight ${isActive ? 'font-medium text-white' : 'text-text-secondary'}`}>
                          {lIdx + 1}. {lecture.title}
                        </p>
                        <p className="text-xs text-text-muted mt-1">{lecture.duration_minutes} min</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
