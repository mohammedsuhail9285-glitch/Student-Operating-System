import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, UserPlus, Settings, Plus, LayoutList } from 'lucide-react';
import apiClient from '../../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalCourses: 0, totalEnrollments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await apiClient.get('/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse-glow w-10 h-10 rounded-full bg-supernova"></div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-supernova', bg: 'bg-supernova/10' },
    { title: 'Total Courses', value: stats.totalCourses, icon: BookOpen, color: 'text-nebula', bg: 'bg-nebula/10' },
    { title: 'Enrollments', value: stats.totalEnrollments, icon: UserPlus, color: 'text-green-400', bg: 'bg-green-400/10' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center space-x-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <Settings className="text-red-400" size={24} />
        </div>
        <h1 className="text-3xl font-heading font-bold">Admin Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {statCards.map(stat => (
          <div key={stat.title} className="glass-card p-6 flex items-center">
            <div className={`w-14 h-14 rounded-full ${stat.bg} flex items-center justify-center mr-5 shrink-0`}>
              <stat.icon className={stat.color} size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-sm font-medium mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/admin/courses" className="glass-card p-6 flex items-start hover:bg-white/5 transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <LayoutList size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">Manage Courses</h3>
            <p className="text-sm text-text-secondary">View, edit, publish, or delete existing courses.</p>
          </div>
        </Link>
        
        <Link to="/admin/courses/new" className="glass-card p-6 flex items-start hover:bg-white/5 transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-supernova/10 border border-supernova/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <Plus size={24} className="text-supernova" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">Create New Course</h3>
            <p className="text-sm text-text-secondary">Build a new course with sections and lectures.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
