import React, { useEffect, useState } from 'react';
import { getWithAuth } from '../api/api';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getWithAuth('http://localhost:5000/api/users/me');
      if (data) {
        setUserData(data);
      } else {
        alert('Unauthorized');
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100">

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {userData ? `Welcome back, ${userData.name} 👋` : 'Loading...'}
        </h1>

        {/* Mood Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">Today’s Mood:</h2>
          <p className="text-gray-700">Feeling good! Keep it up 😊</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <button
            onClick={() => navigate('/mood')}
            className="bg-purple-500 hover:bg-purple-600 text-white rounded-xl p-6 shadow-md transition"
          >
            Mood Tracker
          </button>

          <button
            onClick={() => navigate('/mood-history')}
            className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl p-6 shadow-md transition"
          >
            Mood History
          </button>

          <button
            onClick={() => navigate('/recommendations')}
            className="bg-green-500 hover:bg-green-600 text-white rounded-xl p-6 shadow-md transition"
          >
            Recommendations
          </button>
        </div>

        {/* Optional Debug (keep it if helpful) */}
        {/* <pre className="mt-6">{userData && JSON.stringify(userData, null, 2)}</pre> */}
      </div>
    </div>
  );
}

export default Dashboard;
