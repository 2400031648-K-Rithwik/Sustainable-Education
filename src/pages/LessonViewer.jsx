import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { PlayCircle, CheckCircle, ArrowLeft } from 'lucide-react';

export default function LessonViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lessons } = useData();
  const [lesson, setLesson] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const foundLesson = lessons.find(l => l.id === parseInt(id));
    if (foundLesson) {
      setLesson(foundLesson);
      setIsCompleted(foundLesson.progress === 100);
    }
  }, [id, lessons]);

  if (!lesson) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading Portal...</div>;
  }

  const handleComplete = () => {
    // In a real app, this would dispatch an update to Context or Backend
    setIsCompleted(true);
    alert('Congratulations! You have completed this lesson. Eco-score increased!');
    navigate('/lessons');
  };

  const themeClass = lesson.themeColor ? `text-${lesson.themeColor}` : 'text-primary';
  const badgeClass = lesson.themeColor ? `bg-${lesson.themeColor}` : 'bg-primary';

  return (
    <div className="lesson-viewer container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <button className="btn btn-outline" style={{ marginBottom: '2rem' }} onClick={() => navigate(-1)}>
         <ArrowLeft size={16} /> Back
      </button>

      <div className="glass-panel" style={{ padding: '3rem', borderLeft: '4px solid var(--color-' + (lesson.themeColor || 'primary') + ')' }}>
        <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)', color: '#fff', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem' }} className={badgeClass}>
          {lesson.category}
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }} className={themeClass}>
          {lesson.title}
        </h1>
        <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '800px', marginBottom: '2rem' }}>
          {lesson.description}
        </p>

        {/* Video Area */}
        {lesson.videoUrl ? (
          <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '3rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            <iframe 
              width="100%" 
              height="100%" 
              src={lesson.videoUrl} 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="flex-center" style={{ width: '100%', aspectRatio: '16/9', background: 'rgba(0,0,0,0.5)', borderRadius: 'var(--radius-lg)', position: 'relative', marginBottom: '3rem', overflow: 'hidden' }}>
             <PlayCircle className={themeClass} size={80} style={{ opacity: 0.8, cursor: 'pointer', transition: 'all var(--transition-fast)' }} onMouseOver={(e) => e.target.style.opacity = '1'} onMouseOut={(e) => e.target.style.opacity = '0.8'} />
             <div style={{ position: 'absolute', bottom: '1rem', left: '1.5rem', color: '#fff', fontWeight: 500 }}>
               Module 1: Getting Started
             </div>
          </div>
        )}

        <div className="lesson-content" style={{ marginTop: '3rem' }}>
           <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Key Takeaways</h3>
           <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
             <li>Understand the impact of your daily choices.</li>
             <li>Learn about resources available to switch routines.</li>
             <li>Interactive challenges to map your personal footprint.</li>
           </ul>
        </div>

        <div style={{ marginTop: '3rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          {isCompleted ? (
            <div className={`flex-center ${themeClass}`} style={{ gap: '0.5rem', fontWeight: 600 }}>
               <CheckCircle size={24} /> Lesson Completed
            </div>
          ) : (
            <button className={`btn ${badgeClass}`} style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', color: '#fff' }} onClick={handleComplete}>
               Mark as Complete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
