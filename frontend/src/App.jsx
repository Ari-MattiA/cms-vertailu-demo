import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [articles, setArticles] = useState([]);

  const CMS_URL = "http://localhost:1338";

  useEffect(() => {
    fetch("http://localhost:3000/api/articles")
      .then((response) => response.json())
      .then((data) => {
        setArticles(data.data);
      })
      .catch((error) => {
        console.error("Error fetching articles:", error);
      });
  }, []);

  return (
    <div>
      <h1>NordicBridge CMS Demo</h1>

      <p>
        This React interface retrieves content from Strapi CMS through a
        Node.js backend.
      </p>

      <h2>Articles</h2>

      {articles.length === 0 && <p>No articles available.</p>}

      {articles.map((article) => {
        const author = article.author;

        const avatarUrl = author?.Avatar?.url
          ? `${CMS_URL}${author.Avatar.url}`
          : null;

        return (
          <article key={article.id}>
            <h3>{article.Title}</h3>

            {author && (
              <div>
                {avatarUrl && (
                  <img
                    src={avatarUrl}
                    alt={author.Name}
                    width="120"
                    style={{
                      borderRadius: "50%",
                      marginTop: "10px",
                      marginBottom: "10px",
                    }}
                  />
                )}

                <p>
                  <strong>Author:</strong> {author.Name}
                </p>
              </div>
            )}

            {article.content?.map((block, index) => (
              <p key={index}>
                {block.children?.map((child) => child.text).join("")}
              </p>
            ))}
          </article>
        );
      })}
    </div>
  );
}

export default App;