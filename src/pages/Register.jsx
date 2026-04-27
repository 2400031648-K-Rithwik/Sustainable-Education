import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (register(name, email, password)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page flex-center" style={{ minHeight: '80vh', padding: '2rem' }}>
      <div className="auth-card glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div className="flex-center" style={{ marginBottom: '2rem', flexDirection: 'column' }}>
          <Leaf size={48} className="text-primary mb-2" />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Join EcoLearn</h2>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Create an account to start tracking.</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Full Name</label>
            <input 
              type="text" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-dark-surface)', color: 'var(--color-text-main)', border: '1px solid var(--color-dark-border)' }} 
              placeholder="John Doe"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-dark-surface)', color: 'var(--color-text-main)', border: '1px solid var(--color-dark-border)' }} 
              placeholder="student@example.com"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Password</label>
            <input 
               type="password" 
               required 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-dark-surface)', color: 'var(--color-text-main)', border: '1px solid var(--color-dark-border)' }} 
               placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.875rem', marginTop: '0.5rem', fontSize: '1rem' }}>
            Register Account
          </button>
        </form>
        
        <div className="text-center" style={{ marginTop: '2rem', fontSize: '0.875rem' }}>
           <span className="text-muted">Already have an account? </span>
           <NavLink to="/login" className="text-primary" style={{ fontWeight: 600 }}>Log In</NavLink>
        </div>
      </div>
    </div>
  );
}
