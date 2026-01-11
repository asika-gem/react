import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-US", { hour12: true }) );
  const [date, setDate] = useState(new Date().toLocaleDateString("en-US"));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-US", { hour12: true }));
      setDate(new Date().toLocaleDateString("en-US"));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-72 text-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          Digital Clock
        </h2>

        <p className="text-3xl font-bold text-blue-600">{time}</p>

        <p className="text-sm text-gray-500 mt-2">{date}</p>
      </div>
    </div>
  );
};

export default Clock;
