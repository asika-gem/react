import React, { useEffect, useState } from "react";

const Clothing = () => {
  const [cloths, setCloths] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setCloths(data))
      .catch((error) => console.error("error fetching clothings:", error));
  }, []);

  return (
    <div className="p-6">
      {cloths.length === 0 ? (
        <div className="text-center text-lg font-semibold">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cloths.map((cloth) => (
            <div
              key={cloth.id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={cloth.image}
                alt={cloth.title}
                className="h-48 w-full object-contain mb-4"
              />

              <p className="font-semibold mb-1 line-clamp-2">{cloth.title}</p>

              <p className="text-sm text-gray-600 mb-2 line-clamp-3">
                {cloth.description}
              </p>

              <h1 className="text-lg font-bold text-green-600">
                ${cloth.price}
              </h1>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Clothing;
