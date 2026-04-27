import React from 'react';
import { NavLink } from 'react-router-dom';
import { Leaf, ArrowRight, Activity, Users } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero container">
        <div className="hero-content animate-fade-in">
          <div className="badge glass-panel">Sustainable Living Platform</div>
          <h1 className="hero-title">
            Empower Your Future with <span className="text-primary">Eco-Friendly</span> Habits
          </h1>
          <p className="hero-subtitle">
            Join thousands of students learning to reduce waste, switch to renewable energy, and make daily choices that protect our planet.
          </p>
          <div className="hero-actions">
            <NavLink to="/dashboard" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
              Start Learning <ArrowRight size={18} />
            </NavLink>
            <NavLink to="/projects" className="btn btn-outline" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
              View Projects
            </NavLink>
          </div>
        </div>
        
        <div className="hero-visual glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="visual-circle">
            <Leaf size={64} className="text-primary" />
          </div>
          <div className="visual-stats">
             <div className="stat-item">
               <Activity size={20} className="text-primary"/>
               <span>Track Your Footprint</span>
             </div>
             <div className="stat-item">
               <Users size={20} className="text-primary"/>
               <span>Community Projects</span>
             </div>
          </div>
        </div>
      </section>

      {/* Scrolling Logo Ticker */}
      <section className="logo-ticker-section">
        <p className="ticker-label text-muted text-center" style={{ fontSize: '0.875rem', marginBottom: '1.5rem', fontWeight: 500 }}>
          SUPPORTED BY ECO-INITIATIVES
        </p>
        <div className="ticker-container">
          <div className="ticker-track">
            {/* First set of logos */}
            <div className="ticker-item"><img src="/src/assets/tree_logo_1_1777312883460.png" alt="Eco Logo 1" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_2_1777313379095.png" alt="Eco Logo 2" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_1_1777312883460.png" alt="Eco Logo 3" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_2_1777313379095.png" alt="Eco Logo 4" /></div>
            
            {/* Duplicated set for seamless loop */}
            <div className="ticker-item"><img src="/src/assets/tree_logo_1_1777312883460.png" alt="Eco Logo 1" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_2_1777313379095.png" alt="Eco Logo 2" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_1_1777312883460.png" alt="Eco Logo 3" /></div>
            <div className="ticker-item"><img src="/src/assets/tree_logo_2_1777313379095.png" alt="Eco Logo 4" /></div>
          </div>
        </div>
      </section>

      <section className="features container">
         <h2 className="section-title text-center">Why Learn With Us?</h2>
         <div className="features-grid">
            <div className="feature-card glass-panel">
               <Leaf size={32} className="text-primary mb-2" />
               <h3>Interactive Lessons</h3>
               <p className="text-muted">Engage with dynamic content on renewable energy and sustainable living.</p>
            </div>
            <div className="feature-card glass-panel">
               <Activity size={32} className="text-secondary mb-2" />
               <h3>Progress Tracking</h3>
               <p className="text-muted">Monitor your carbon savings and eco-score as you complete courses.</p>
            </div>
            <div className="feature-card glass-panel">
               <Users size={32} className="text-primary mb-2" />
               <h3>Community Giving</h3>
               <p className="text-muted">Find local eco-projects and volunteer to make a real-world impact.</p>
            </div>
         </div>
      </section>
    </div>
  );
}
