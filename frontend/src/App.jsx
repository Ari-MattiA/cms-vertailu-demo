import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/articles")
      .then((response) => response.json())
      .then((data) => {
        setArticles(data.data);
      })
      .catch((error) => {
        console.error("Virhe artikkelien haussa:", error);
      });
  }, []);

  return (
    <div>
      <h1>NordicBridge CMS Demo</h1>

      <p>
        Tämä React-käyttöliittymä hakee sisällön Node.js-backendin kautta
        Strapi CMS:stä.
      </p>

      <h2>Articles</h2>

      {articles.length === 0 && <p>Ei artikkeleita.</p>}

      {articles.map((article) => (
        <article key={article.id}>
          <h3>{article.Title}</h3>

          {article.author && (
            <p>
              <strong>Author:</strong> {article.author.Name}
            </p>
          )}

          {article.content?.map((block, index) => (
            <p key={index}>
              {block.children?.map((child) => child.text).join("")}
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}

export default App;