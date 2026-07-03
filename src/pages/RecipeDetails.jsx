import { useState } from "react";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";

function RecipeDetails() {
  const location = useLocation();
  const recipeData = location.state?.recipe;

  // ✅ FIX: Prevent blank screen crash
  if (!recipeData) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>No Recipe Found</h2>
        <p>Please go back and select a recipe again.</p>
      </div>
    );
  }

  const [servings, setServings] = useState(4);
  const [startedCooking, setStartedCooking] = useState(false);

  const baseServings = 4;
  const ingredients = recipeData?.recipeIngredients || [];

  // SCALE INGREDIENTS
  const scaledIngredients = ingredients.map((item) => {
    const quantity = Number(
      ((item.quantity * servings) / baseServings).toFixed(1)
    );

    return {
      ...item,
      quantity,
    };
  });

  const cookingTime = parseInt(recipeData?.time) || 25;

  const estimatedTime = Math.round(
    (cookingTime * servings) / baseServings
  );

  // ⭐ FAVORITES FUNCTION
  const handleSaveFavorite = () => {
    const existing = JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyExists = existing.find(
      (item) => item.name === recipeData.name
    );

    if (alreadyExists) {
      alert("Already in Favorites ❤️");
      return;
    }

    const updated = [...existing, recipeData];
    localStorage.setItem("favorites", JSON.stringify(updated));

    alert("Saved to Favorites ❤️");
  };

  return (
    <>
      <Navbar />

      <div className="breadcrumb"></div>

      <div className="recipe-details">

        {/* HERO SECTION */}
        <div className="recipe-top">

          <div className="recipe-text">

            <span className="recipe-category">
              🍽️ HOME STYLE RECIPE
            </span>

            <h1>{recipeData?.name}</h1>

            <p className="recipe-description">
              Enjoy this delicious homemade recipe prepared with fresh ingredients.
            </p>

            <div className="recipe-stats">

              <button
                className="cook-btn"
                onClick={() => setStartedCooking(true)}
              >
                {startedCooking
                  ? "👨‍🍳 Cooking Started"
                  : "▶ Start Cooking"}
              </button>

              <button
                  className="favorite-btn"
                   onClick={handleSaveFavorite}
              >
                  ❤️ Save Recipe
                 </button>

             
              <div className="stat-box">
                <h4>Cooking Time</h4>
                <p>{estimatedTime} mins</p>
              </div>

              <div className="stat-box">
                <h4>Difficulty</h4>
                <p>{recipeData?.difficulty || "Easy"}</p>
              </div>

              <div className="stat-box">
                <h4>Rating</h4>
                <p>{recipeData?.rating || "4.8"}</p>
              </div>

              <div className="stat-box">
                <h4>Servings</h4>
                <p>{servings}</p>
              </div>

            </div>

          </div>

          <div className="recipe-top-image">
            <div className="image-frame">
              <img
                src={recipeData?.image}
                alt={recipeData?.name}
              />
            </div>
          </div>

        </div>

        {/* CONTENT */}
        <div className="recipe-content-grid">

          {/* INGREDIENTS */}
          <div className="ingredients-card">

            <h2 className="section-title">
              Ingredients Required
            </h2>

            <div className="ingredient-list">

              {scaledIngredients.length > 0 ? (
                scaledIngredients.map((item, index) => (
                  <div key={index} className="ingredient-row">
                    <span>🥗 {item.name}</span>
                    <span>
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                ))
              ) : (
                <p>No ingredients available</p>
              )}

            </div>

          </div>

          {/* STEPS */}
          <div className="steps-card">

            <h2 className="section-title">
              Cooking Steps
            </h2>

            {recipeData?.steps?.length ? (
              <ol>
                {recipeData.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            ) : (
              <p>No steps available</p>
            )}

          </div>

        </div>
      </div>
    </>
  );
}

export default RecipeDetails;