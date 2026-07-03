import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  // Remove from favorites
  const removeFavorite = (name) => {
    const updated = favorites.filter(
      (item) => item.name !== name
    );

    setFavorites(updated);
    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-header">
          <h1>My Favorites ❤️</h1>
          <p>
            Your saved recipes will appear here.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: "50px",
            }}
          >
            <h2>No Favorites Yet</h2>
            <p>
              Go to recipes and click "Save Recipe"
              to add them here.
            </p>

            <Link to="/recipes">
              <button className="primary-btn">
                Browse Recipes
              </button>
            </Link>
          </div>
        ) : (
          <div className="recipe-grid">
            {favorites.map((recipe, index) => (
              <div className="recipe-card" key={index}>
                <img
                  src={recipe.image}
                  alt={recipe.name}
                />

                <div className="recipe-content">
                  <h3>{recipe.name}</h3>

                  <p>
                    ⏱ {recipe.time} •{" "}
                    {recipe.difficulty}
                  </p>

                  <button
                    className="view-btn"
                    onClick={() =>
                      removeFavorite(recipe.name)
                    }
                    style={{
                      marginTop: "10px",
                      background: "#7B564D",
                    }}
                  >
                    Remove ❌
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Favorites;