import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Calendar, Users, MapPin, ArrowLeft } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = useData();
  const [project, setProject] = useState(null);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const found = projects.find(p => p.id === parseInt(id));
    if (found) {
      setProject(found);
    }
  }, [id, projects]);

  if (!project) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading Portal...</div>;
  }

  const themeClass = project.themeColor ? `text-${project.themeColor}` : 'text-primary';
  const badgeClass = project.themeColor ? `bg-${project.themeColor}` : 'bg-primary';

  const handleJoin = () => {
    setJoined(true);
    alert(`You have successfully RSVP'd for ${project.title}!`);
  };

  return (
    <div className="project-detail container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <button className="btn btn-outline" style={{ marginBottom: '2rem' }} onClick={() => navigate(-1)}>
         <ArrowLeft size={16} /> Back
      </button>

      <div className="project-header glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '8px' }} className={badgeClass}></div>
         
         <div className="flex-between" style={{ alignItems: 'flex-start' }}>
           <div>
             <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }} className={themeClass}>{project.title}</h1>
             <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '600px' }}>{project.description}</p>
           </div>
           <div className="glass-panel" style={{ padding: '1.5rem', minWidth: '250px', background: 'rgba(255,255,255,0.02)' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Event Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <Calendar size={18} className={themeClass} /> Next Saturday, 9:00 AM
                </div>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <MapPin size={18} className={themeClass} /> Downtown Eco Plaza
                </div>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <Users size={18} className={themeClass} /> {project.participants + (joined ? 1 : 0)} Participants
                </div>
              </div>
              
              <button 
                disabled={joined}
                className={`btn ${badgeClass}`} 
                style={{ width: '100%', marginTop: '1.5rem', color: '#fff', opacity: joined ? 0.5 : 1, cursor: joined ? 'default' : 'pointer' }}
                onClick={handleJoin}
              >
                {joined ? "You're Going!" : "Join Activity"}
              </button>
           </div>
         </div>
      </div>
    </div>
  );
}
