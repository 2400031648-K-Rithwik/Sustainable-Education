import React from 'react';
import { Users, BookOpen, Activity, Leaf } from 'lucide-react';
import AdminStatCard from '../components/AdminStatCard';
import { useData } from '../context/DataContext';

export default function AdminDashboard() {
  const { lessons, projects } = useData();

  return (
    <div className="admin-dashboard container animate-fade-in">
       <h2 className="page-title">Platform Overview</h2>
       <p className="page-subtitle">Manage educational content and monitor student engagement.</p>

       <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <AdminStatCard title="Total Students" value="1,248" icon={Users} trend={12} />
          <AdminStatCard title="Active Course Enrollments" value="842" icon={BookOpen} trend={5} />
          <AdminStatCard title="Community Projects" value={projects.length} icon={Leaf} trend={0} />
          <AdminStatCard title="Platform Eco-Score" value="92" icon={Activity} trend={3} />
       </div>

       <div className="management-sections" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
             <h3 style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
               Recent Lessons 
               <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem' }}>Add New</button>
             </h3>
             <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {lessons.map(l => (
                 <li key={l.id} className="flex-between" style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                   <div>
                     <div style={{ fontWeight: 600 }}>{l.title}</div>
                     <div className="text-muted" style={{ fontSize: '0.8rem' }}>{l.category}</div>
                   </div>
                   <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>Edit</button>
                 </li>
               ))}
             </ul>
          </div>
          
          <div className="glass-panel" style={{ padding: '2rem' }}>
             <h3 style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
               Active Projects 
               <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem' }}>Add New</button>
             </h3>
             <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {projects.map(p => (
                 <li key={p.id} className="flex-between" style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                   <div>
                     <div style={{ fontWeight: 600 }}>{p.title}</div>
                     <div className="text-muted" style={{ fontSize: '0.8rem' }}>{p.participants} Participants</div>
                   </div>
                   <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>Manage</button>
                 </li>
               ))}
             </ul>
          </div>
       </div>
    </div>
  );
}
