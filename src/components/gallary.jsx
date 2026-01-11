import React, { useEffect, useState } from "react";

const Gallary = () => {
  const [images, setImages] = useState([]);
  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=1&limit=20")
      .then((response) => response.json())
      .then((data) => setImages(data))
      .then((error) => console.error("error fetching images:", error));
  });
  return (
    <div>
      {images === 0 ? (
        <div>loading</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <img
                src={image.download_url}
                alt={image.author}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Author:</span> {image.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallary;
