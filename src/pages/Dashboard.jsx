import React from 'react';
import { useAuth } from '../context/AuthContext';
import UserDashboard from './UserDashboard';
import AdminDashboard from './AdminDashboard';

export default function Dashboard() {
  const { role } = useAuth();

  return (
    <div className="dashboard-container">
      {role === 'admin' ? <AdminDashboard /> : <UserDashboard />}
    </div>
  );
}
