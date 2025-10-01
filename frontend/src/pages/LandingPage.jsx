// src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-50 text-center px-4">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">Welcome to MindMirror 🧠</h1>
      <p className="text-gray-600 mb-6">
        Track your mood, improve your mental health, and grow daily.
      </p>
      <div className="space-x-4">
        <Link to="/login" className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
          Login
        </Link>
        <Link to="/signup" className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-100 transition">
          Sign Up
        </Link>
      </div>
    </div>
  );
};
export default LandingPage;

