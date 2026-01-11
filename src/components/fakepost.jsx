import React, { useEffect, useState } from "react";

const Fakepost = () => {
  const [bodys, setBody] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setBody(data))
      .catch((error) => console.error("error fetching posts:", error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Fake Posts</h1>

      {bodys.length === 0 ? (
        <p className="text-center text-lg font-semibold">Loading...</p>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {bodys.map((body) => (
            <div
              key={body.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Title: {body.title}
              </h2>
              <p className="text-gray-600">Body: {body.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Fakepost;
