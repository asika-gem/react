import React, { useEffect, useState } from "react";

const Article = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("https://dev.to/api/articles?per_page=30")
      .then((response) => response.json())
      .then((data) => {
        setArticles(data);
      })
      .catch((error) => console.error("error fetching articles:", error));
  }, []);

  return (
    <div className="p-6">
      {articles.length === 0 ? (
        <div className="text-center text-lg font-semibold text-gray-600">
          Loading articles...
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <p className="text-lg font-bold mb-2">{article.title}</p>

              <p className="text-sm text-gray-600 mb-3">
                {article.description}
              </p>

              {article.cover_image && (
                <img
                  src={article.cover_image}
                  alt={article.social_image}
                  className="w-full h-48 object-cover rounded"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Article;
