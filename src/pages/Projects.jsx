import React from 'react';
import { useData } from '../context/DataContext';
import { Users, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Projects() {
  const { projects } = useData();
  const navigate = useNavigate();

  return (
    <div className="projects-page container animate-fade-in">
       <h2 className="page-title">Community & Physical Activities</h2>
       <p className="page-subtitle">Put your knowledge into action and volunteer in health or community events.</p>

       <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2rem' }}>
         {projects.map(project => {
           const themeClass = project.themeColor ? `text-${project.themeColor}` : 'text-primary';
           const bgClass = project.themeColor ? `bg-${project.themeColor}` : 'bg-primary';
           return (
             <div key={project.id} className="project-card glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', borderTop: `4px solid var(--color-${project.themeColor || 'primary'})` }}>
               <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }} className={themeClass}>{project.title}</h3>
               <p className="text-muted" style={{ flex: 1, marginBottom: '1.5rem' }}>{project.description}</p>
               
               <div className="project-meta flex-between" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="text-muted flex-center" style={{ gap: '0.3rem', fontSize: '0.85rem' }}>
                      <Users size={16} />
                      <span>{project.participants} Joined</span>
                    </div>
                    <div className="text-muted flex-center" style={{ gap: '0.3rem', fontSize: '0.85rem' }}>
                      <Calendar size={16} />
                      <span>Upcoming</span>
                    </div>
                  </div>
                  <button className={`btn ${bgClass}`} onClick={() => navigate(`/projects/${project.id}`)} style={{ color: '#fff' }}>
                    View & Join
                  </button>
               </div>
             </div>
           );
         })}
       </div>
    </div>
  );
}
