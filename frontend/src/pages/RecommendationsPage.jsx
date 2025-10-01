import React, { useEffect, useState } from 'react';

function RecommendationsPage() {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendation = async () => {
      const token = localStorage.getItem('token');

      try {
        const res = await fetch('http://localhost:5000/api/humeurs/last', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.recommendation) {
          setRecommendation(data.recommendation);
        } else {
          setRecommendation(null);
        }

      } catch (err) {
        console.error('Error fetching recommendation:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendation();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Current Recommendation</h1>
      {loading ? (
        <p>Loading...</p>
      ) : !recommendation ? (
        <p>No recommendation available yet. Try logging your mood!</p>
      ) : (
        <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-xl">
          <p className="text-lg font-semibold text-green-700 mb-2">
            {recommendation.message}
          </p>
          <blockquote className="italic text-gray-600">
            "{recommendation.quote}"
          </blockquote>
          <p className="mt-3 text-gray-700">
            ✨ Try this habit: <strong>{recommendation.habit}</strong>
          </p>
          <a
            href={recommendation.exercise}
            className="inline-block mt-3 text-indigo-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Go to Suggested Exercise
          </a>
        </div>
      )}
    </div>
  );
}

export default RecommendationsPage;

