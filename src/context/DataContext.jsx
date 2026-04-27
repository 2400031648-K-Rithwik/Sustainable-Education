import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [lessons, setLessons] = useState([
    {
      id: 1,
      title: 'Introduction to Renewable Energy',
      description: 'Learn how solar, wind, and hydro power are reshaping our energy future.',
      category: 'Energy',
      progress: 100,
      videoUrl: 'https://www.youtube.com/embed/1kUE0BZtTRc'
    },
    {
      id: 2,
      title: 'Mastering Waste Reduction',
      description: 'Practical steps to minimize household waste, compost, and recycle effectively.',
      category: 'Waste',
      progress: 40,
      videoUrl: 'https://www.youtube.com/embed/52pjTKl8E6M'
    },
    {
      id: 3,
      title: 'Eco-Friendly Lifestyle Choices',
      description: 'Daily habits that make a massive difference in your carbon footprint.',
      category: 'Lifestyle',
      progress: 0,
      themeColor: 'primary'
    },
    {
      id: 4,
      title: 'Plant-Based Nutrition Diets',
      description: 'Explore the health benefits of sustainable eating choices and local-sourced foods.',
      category: 'Health',
      progress: 0,
      themeColor: 'health'
    },
    {
      id: 5,
      title: 'Green Commuting & Cycling',
      description: 'Maximize your physical activities while reducing emission outputs by cycling.',
      category: 'Activity',
      progress: 0,
      themeColor: 'activity'
    }
  ]);

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Community Garden Initiative',
      description: 'Join local members in planting a sustainable vegetable garden.',
      participants: 45,
    },
    {
      id: 2,
      title: 'Beach Cleanup Drive',
      description: 'Spend your weekend cleaning up the coastline and sorting recyclable plastics.',
      participants: 120,
      themeColor: 'primary'
    },
    {
      id: 3,
      title: 'City Marathon for Clean Air',
      description: 'Join thousands of runners in a 10K physical activity marathon to push for clean air.',
      participants: 530,
      themeColor: 'activity'
    },
    {
      id: 4,
      title: 'Mental Health Nature Retreat',
      description: 'A guided hiking and meditation session focused on eco-therapy and physical wellbeing.',
      participants: 35,
      themeColor: 'health'
    }
  ]);

  const [userStats] = useState({
    ecoScore: 85,
    lessonsCompleted: 1,
    carbonSavedKg: 42,
  });

  const [habits, setHabits] = useState([
    { id: 1, text: 'Use a reusable water bottle', completed: true },
    { id: 2, text: 'Unplug idle electronics', completed: false },
    { id: 3, text: 'Take a 5-minute shower', completed: false },
    { id: 4, text: 'Sort recycling completely', completed: true },
  ]);

  const [badges, setBadges] = useState([
    { id: 1, name: 'Eco Starter', icon: '🌱', date: 'Oct 12' },
    { id: 2, name: 'Energy Saver', icon: '⚡', date: 'Oct 18' },
    { id: 3, name: 'Recycle Hero', icon: '♻️', date: 'Nov 02' },
  ]);

  const toggleHabit = (id) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <DataContext.Provider value={{ lessons, projects, userStats, habits, setHabits, toggleHabit, badges }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
