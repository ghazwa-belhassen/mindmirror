import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import MoodPage from './pages/MoodPage';
import MoodHistoryPage from './pages/MoodHistoryPage';
import RecommendationsPage from './pages/RecommendationsPage';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  // Keep token updated on changes
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* ✅ Navbar gets token prop to show correct links */}
        <Navbar token={token} />
        <Routes>
          {/* 🔓 Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 🔒 Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/mood"
            element={
              <PrivateRoute>
                <MoodPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/mood-history"
            element={
              <PrivateRoute>
                <MoodHistoryPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/recommendations"
            element={
              <PrivateRoute>
                <RecommendationsPage />
              </PrivateRoute>
            }
          />
          {/* ❗ Catch-all 404 Page */}
          <Route
            path="*"
            element={<h1 className="text-center text-2xl mt-10">404 - Page Not Found</h1>}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;



