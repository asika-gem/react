import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const add = () => {
    setCount(count + 1);
  };
  const reset = () => {
    setCount(0);
  };
  const subtract = () => {
    setCount(count - 1);
  };

  return (
    <div className=" flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Counter App</h1>

        <div className="text-4xl font-semibold mb-6 text-blue-600">{count}</div>

        <div className="flex justify-between gap-3">
          <button
            onClick={subtract}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
          >
            SUBTRACT
          </button>

          <button
            onClick={reset}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg transition"
          >
            RESET
          </button>

          <button
            onClick={add}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition"
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
