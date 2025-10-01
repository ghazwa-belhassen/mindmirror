// src/components/MoodList.jsx
import React from 'react';

function MoodList({ moods }) {
  if (!moods.length) {
    return <p className="text-center text-gray-500">No mood history yet.</p>;
  }

  return (
    <ul className="max-w-md mx-auto space-y-3">
      {moods.map((mood, index) => (
        <li
          key={index}
          className="flex justify-between bg-white rounded-lg shadow p-3"
        >
          <span className="font-medium text-gray-700">
            {new Date(mood.date).toLocaleDateString()}
          </span>
          <span className="font-semibold text-blue-600">{mood.niveau}</span>
        </li>
      ))}
    </ul>
  );
}

export default MoodList;
