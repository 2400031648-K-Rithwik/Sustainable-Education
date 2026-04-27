import React from 'react';
import { useData } from '../context/DataContext';
import LessonCard from '../components/LessonCard';

export default function Lessons() {
  const { lessons } = useData();

  return (
    <div className="lessons-page container animate-fade-in">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h2 className="page-title">Course Catalog</h2>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Explore topics to lead a greener life.</p>
        </div>
        <div className="filter-controls">
          <select className="glass-panel" style={{ padding: '0.5rem 1rem', background: 'var(--color-dark-surface)', color: 'var(--color-text-main)', border: '1px solid var(--color-dark-border)' }}>
            <option>All Categories</option>
            <option>Energy</option>
            <option>Waste</option>
            <option>Lifestyle</option>
          </select>
        </div>
      </div>
      
      <div className="lessons-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {lessons.map(lesson => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
