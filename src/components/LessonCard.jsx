import React from 'react';
import { PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './LessonCard.css';

export default function LessonCard({ lesson }) {
  const navigate = useNavigate();
  const themeClass = lesson.themeColor ? `text-${lesson.themeColor}` : 'text-primary';
  const bgClass = lesson.themeColor ? `bg-${lesson.themeColor}` : 'bg-primary';

  return (
    <div className="lesson-card glass-panel animate-fade-in" style={{ borderTop: `4px solid var(--color-${lesson.themeColor || 'primary'})` }}>
      <div className={`lesson-category ${themeClass}`}>{lesson.category}</div>
      <h3 className="lesson-title">{lesson.title}</h3>
      <p className="lesson-desc text-muted">{lesson.description}</p>
      
      <div className="lesson-footer flex-between">
        <div className="lesson-progress">
          <div className="progress-bar-container">
            <div className={`progress-bar-fill ${bgClass}`} style={{ width: `${lesson.progress}%` }}></div>
          </div>
          <span className="progress-text">{lesson.progress}% Complete</span>
        </div>
        
        <button className={`btn ${bgClass}`} onClick={() => navigate(`/lessons/${lesson.id}`)} style={{ color: '#fff' }}>
          <PlayCircle size={18} />
          {lesson.progress === 100 ? 'Review' : 'Start'}
        </button>
      </div>
    </div>
  );
}
