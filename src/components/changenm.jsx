

import React, { useState } from "react";

const ChangeName = () => {
  const [name, setName] = useState("Hi, I am Aashika");

  const changeName = () => {
    setName("Hi, I am Nisha");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Box / Card */}
      <div className="bg-white p-8 rounded-xl shadow-lg w-80 text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">{name}</h2>

        <button
          onClick={changeName}
          className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition duration-300"
        >
          Change Name
        </button>
      </div>
    </div>
  );
};

export default ChangeName;


