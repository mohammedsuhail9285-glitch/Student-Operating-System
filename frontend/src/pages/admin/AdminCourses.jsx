import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import apiClient from '../../api/client';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await apiClient.get('/admin/courses');
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      await apiClient.put(`/admin/courses/${id}/publish`, { is_published: !currentStatus });
      setCourses(courses.map(c => c.id === id ? { ...c, is_published: !currentStatus } : c));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) return;
    try {
      await apiClient.delete(`/admin/courses/${id}`);
      setCourses(courses.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-pulse-glow w-10 h-10 rounded-full bg-supernova"></div></div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Link to="/admin" className="inline-flex items-center text-sm text-text-muted hover:text-white mb-6 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to Dashboard
      </Link>

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold">Manage Courses</h1>
        <Link to="/admin/courses/new" className="btn-primary flex items-center">
          <Plus size={18} className="mr-2" /> New Course
        </Link>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Course</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Category</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-text-secondary">No courses found.</td>
                </tr>
              ) : courses.map(course => (
                <tr key={course.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-white mb-1">{course.title}</div>
                    <div className="text-xs text-text-secondary">{course.lecture_count} lectures</div>
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs">
                      {course.category}
                    </span>
                  </td>
                  <td className="p-4">
                    {course.is_published ? (
                      <span className="px-2.5 py-1 bg-green-400/10 text-green-400 border border-green-400/20 rounded-md text-xs flex w-max items-center">
                        <Eye size={12} className="mr-1.5" /> Published
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-white/10 text-text-secondary border border-white/20 rounded-md text-xs flex w-max items-center">
                        <EyeOff size={12} className="mr-1.5" /> Draft
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => handleTogglePublish(course.id, course.is_published)}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors"
                        title={course.is_published ? "Unpublish" : "Publish"}
                      >
                        {course.is_published ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <Link 
                        to={`/admin/courses/${course.id}/edit`}
                        className="p-2 bg-supernova/10 text-supernova hover:bg-supernova/20 rounded border border-supernova/20 transition-colors"
                      >
                        <Edit size={16} />
                      </Link>
                      <button 
                        onClick={() => handleDelete(course.id)}
                        className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded border border-red-500/20 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
