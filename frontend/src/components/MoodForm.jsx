// src/components/MoodForm.jsx
import React, { useState } from 'react';

function MoodForm({ onSubmit }) {
  const [niveau, setNiveau] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(niveau);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-md">
      <label htmlFor="mood" className="block mb-2 font-semibold text-gray-700">
        How are you feeling today? (1 - 10)
      </label>

      <input
        id="mood"
        type="range"
        min="1"
        max="10"
        value={niveau}
        onChange={(e) => setNiveau(Number(e.target.value))}
        className="w-full"
      />
      <div className="text-center my-2 text-lg font-bold text-blue-600">{niveau}</div>

      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
      >
        Submit Mood
      </button>
    </form>
  );
}

export default MoodForm;
