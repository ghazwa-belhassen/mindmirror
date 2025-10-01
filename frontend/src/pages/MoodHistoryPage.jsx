import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

function MoodHistoryPage() {
  const [moods, setMoods] = useState([]);

  const fetchMoods = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/humeurs', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch moods');
      const data = await res.json();
      setMoods(data);
    } catch (err) {
      console.error('Error fetching moods:', err);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-white to-indigo-100 px-4 py-8">
     
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Mood History</h1>

      <div className="max-w-2xl mx-auto space-y-4">
        {moods.length === 0 ? (
          <p className="text-center text-gray-500">No moods submitted yet.</p>
        ) : (
          moods.map((mood) => (
            <div
              key={mood.id}
              className="flex justify-between items-center bg-white shadow rounded-xl px-6 py-4"
            >
              <div className="text-lg font-medium text-gray-800">{mood.label}</div>
              <div className="text-sm text-gray-500">
                {new Date(mood.date).toLocaleString('fr-FR', {
                  weekday: 'short',
                  day: '2-digit',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MoodHistoryPage;


