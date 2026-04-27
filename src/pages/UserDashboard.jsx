import React from 'react';
import { useData } from '../context/DataContext';
import ProgressRing from '../components/ProgressRing';
import LessonCard from '../components/LessonCard';
import { CheckCircle, Circle, Award } from 'lucide-react';

export default function UserDashboard() {
  const { userStats, lessons, habits, toggleHabit, badges } = useData();
  const activeLessons = lessons.filter(l => l.progress > 0 && l.progress < 100);

  return (
    <div className="user-dashboard container animate-fade-in">
      <h2 className="page-title">Your Sustainability Impact</h2>
      <p className="page-subtitle">Track your learning progress and carbon footprint reduction.</p>

      <div className="stats-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass-panel flex-center" style={{ padding: '2rem', flexDirection: 'column' }}>
          <ProgressRing percentage={userStats.ecoScore} label="Overall Eco-Score" />
        </div>
        <div className="glass-panel flex-center" style={{ padding: '2rem', flexDirection: 'column' }}>
           <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>{userStats.carbonSavedKg} kg</h3>
           <span className="text-muted">Carbon Emissions Saved</span>
        </div>
        <div className="glass-panel flex-center" style={{ padding: '2rem', flexDirection: 'column' }}>
           <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{userStats.lessonsCompleted}</h3>
           <span className="text-muted">Masterclasses Completed</span>
        </div>
      </div>

      <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Continue Learning</h3>
      <div className="lessons-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {activeLessons.length > 0 ? (
          activeLessons.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)
        ) : (
          <p className="text-muted">You have no active lessons. Browse the catalog to start learning!</p>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {/* Daily Habits Widget */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
           <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Daily Eco-Habits</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {habits.map(habit => (
                <div 
                  key={habit.id} 
                  className="habit-item flex-between" 
                  onClick={() => toggleHabit(habit.id)}
                  style={{ 
                    padding: '0.75rem', cursor: 'pointer', borderRadius: 'var(--radius-md)', 
                    background: habit.completed ? 'rgba(18, 183, 106, 0.1)' : 'rgba(255,255,255,0.02)',
                    border: habit.completed ? '1px solid rgba(18, 183, 106, 0.3)' : '1px solid transparent',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <span style={{ textDecoration: habit.completed ? 'line-through' : 'none', color: habit.completed ? 'var(--color-primary)' : 'inherit' }}>
                    {habit.text}
                  </span>
                  {habit.completed ? <CheckCircle size={20} className="text-primary" /> : <Circle size={20} className="text-muted" />}
                </div>
             ))}
           </div>
        </div>

        {/* Badges Widget */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
           <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award className="text-secondary" /> Recent Achievements
           </h3>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
              {badges.map(badge => (
                <div key={badge.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                   <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{badge.icon}</div>
                   <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{badge.name}</div>
                   <div className="text-muted" style={{ fontSize: '0.75rem' }}>{badge.date}</div>
                </div>
              ))}
           </div>
        </div>

        {/* Global Leaderboard Widget */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
           <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Weekly Leaderboard</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Jane Doe - 450 pts', 'Alex Kim - 390 pts', 'You - 340 pts', 'Chris E. - 210 pts'].map((leader, i) => (
                <div key={i} className="flex-between" style={{ padding: '0.75rem 1rem', background: i === 2 ? 'rgba(18, 183, 106, 0.1)' : 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: i === 2 ? '1px solid var(--color-primary)' : '1px solid transparent' }}>
                  <span style={{ fontWeight: 600, color: i === 2 ? 'var(--color-primary)' : 'inherit' }}>{i + 1}. {leader.split('-')[0]}</span>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>{leader.split('-')[1]}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Community Forum Widget */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
           <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Active Discussions</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                 <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Best vegan recipes for beginners?</div>
                 <div className="text-muted" style={{ fontSize: '0.75rem' }}>14 replies • Health Channel</div>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                 <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Where to recycle batteries locally</div>
                 <div className="text-muted" style={{ fontSize: '0.75rem' }}>8 replies • Waste Management</div>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                 <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Morning running group - Join us!</div>
                 <div className="text-muted" style={{ fontSize: '0.75rem' }}>32 replies • Physical Activity</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
