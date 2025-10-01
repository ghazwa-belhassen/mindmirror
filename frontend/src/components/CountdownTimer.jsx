import React, { useEffect, useRef, useState } from 'react';

function CountdownTimer({ duration, onComplete, isRunning }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Reset time when duration changes (on key change)
    setTimeLeft(duration);
    clearInterval(intervalRef.current);
  }, [duration]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1 && onComplete) {
            onComplete(); // Notify when countdown ends
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, onComplete]);

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div className="text-center text-4xl font-mono p-6 bg-gray-100 rounded-xl shadow-md w-44 mx-auto">
      {timeLeft > 0 ? formatTime(timeLeft) : 'Done!'}
    </div>
  );
}

export default CountdownTimer;
