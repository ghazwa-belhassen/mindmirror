import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function MoodPage() {
  const [niveau, setNiveau] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      alert('Veuillez vous connecter pour soumettre votre humeur.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/humeurs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ niveau: parseInt(niveau, 10) }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('✅ Humeur enregistrée !');
        setNiveau('');
        setTimeout(() => navigate('/mood-history'), 1500);
      } else {
        setMessage(data.message || '❌ Erreur lors de la soumission.');
      }
    } catch (err) {
      setMessage('❌ Problème de connexion au serveur.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-yellow-100 to-white flex flex-col">
      <div className="flex-grow flex items-center justify-center px-4">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md transition-all duration-300">
          <div className="text-center mb-6">
            <div className="text-4xl mb-2">🧠</div>
            <h1 className="text-2xl font-bold text-gray-800">How are you feeling today?</h1>
            <p className="text-sm text-gray-500">Let us know your mood level</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <select
              value={niveau}
              onChange={(e) => setNiveau(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
            >
              <option value="">Select your mood</option>
              <option value="1">😞 Very Bad (1)</option>
              <option value="2">😕 Bad (2)</option>
              <option value="3">😐 Neutral (3)</option>
              <option value="4">🙂 Good (4)</option>
              <option value="5">😄 Great (5)</option>
            </select>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md"
            >
              Submit Mood
            </button>

            {message && (
              <div className="text-center text-sm font-medium text-green-600 mt-2">
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
export default MoodPage;





