import React, { useState } from "react";

const Moodtracker = () => {
  const [mood, setMood] = useState("😂");

  return (
    <div className=" flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-80">
        <h1 className="text-2xl font-bold mb-4">Mood Tracker</h1>

        <div className="text-6xl mb-6">{mood}</div>

        <div className="flex justify-between gap-3">
          <button
            onClick={() => setMood("😊")}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition"
          >
            Happy
          </button>

          <button
            onClick={() => setMood("😭")}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
          >
            Sad
          </button>

          <button
            onClick={() => setMood("😡")}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
          >
            Angry
          </button>
        </div>
      </div>
    </div>
  );
};

export default Moodtracker;
