import React, { useEffect, useState } from "react";

const Joke = () => {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_ten")
      .then((response) => response.json())
      .then((data) => {
        setJokes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jokes:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center text-lg">Loading jokes...</div>;
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {jokes.map((joke) => (
          <div
            key={joke.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <p className="font-semibold text-gray-800 mb-2">{joke.setup}</p>
            <p className="text-gray-600">{joke.punchline}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Joke;
