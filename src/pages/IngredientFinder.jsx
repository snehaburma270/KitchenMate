import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function IngredientFinder() {
  const ingredients = [
    "Paneer",
    "Tomato",
    "Onion",
    "Butter",
    "Cream",
    "Capsicum",
    "Potato",
    "Cheese",
    "Rice",
    "Milk",
  ];

  const recipes = [
    {
      name: "Paneer Butter Masala",
      time: "25 mins",
      difficulty: "Easy",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",

      ingredients: [
        "Paneer",
        "Tomato",
        "Onion",
        "Butter",
        "Cream",
      ],

      recipeIngredients: [
        { name: "Paneer", quantity: 250, unit: "g" },
        { name: "Tomatoes", quantity: 2, unit: "" },
        { name: "Onions", quantity: 1, unit: "" },
        { name: "Butter", quantity: 2, unit: "tbsp" },
        { name: "Cream", quantity: 100, unit: "ml" },
      ],

      steps: [
        "Heat butter in a pan.",
        "Add onions and sauté until golden.",
        "Add tomatoes and cook until soft.",
        "Add spices and cook for 2 minutes.",
        "Blend into a smooth gravy.",
        "Add paneer cubes.",
        "Pour in fresh cream and simmer.",
        "Serve hot with naan or rice.",
      ],
    },

    {
      name: "Paneer Bhurji",
      time: "15 mins",
      difficulty: "Easy",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",

      ingredients: [
        "Paneer",
        "Tomato",
        "Onion",
      ],

      recipeIngredients: [
        { name: "Paneer", quantity: 200, unit: "g" },
        { name: "Tomato", quantity: 2, unit: "" },
        { name: "Onion", quantity: 1, unit: "" },
      ],

      steps: [
        "Heat oil in a pan.",
        "Add chopped onions.",
        "Cook tomatoes until soft.",
        "Add crumbled paneer.",
        "Mix spices thoroughly.",
        "Cook for 3-4 minutes.",
        "Serve hot with chapati.",
      ],
    },

    {
      name: "Veg Fried Rice",
      time: "20 mins",
      difficulty: "Medium",
      rating: "4.6",
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",

      ingredients: [
        "Rice",
        "Onion",
        "Capsicum",
      ],

      recipeIngredients: [
        { name: "Rice", quantity: 2, unit: "cups" },
        { name: "Onion", quantity: 1, unit: "" },
        { name: "Capsicum", quantity: 1, unit: "" },
        { name: "Soy Sauce", quantity: 2, unit: "tbsp" },
      ],

      steps: [
        "Cook rice and cool completely.",
        "Heat oil in a wok.",
        "Add onion and capsicum.",
        "Stir fry vegetables.",
        "Add cooked rice.",
        "Pour soy sauce.",
        "Mix well and serve hot.",
      ],
    },

    {
      name: "Cheese Potato Balls",
      time: "30 mins",
      difficulty: "Easy",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",

      ingredients: [
        "Potato",
        "Cheese",
      ],

      recipeIngredients: [
        { name: "Potatoes", quantity: 4, unit: "" },
        { name: "Cheese", quantity: 100, unit: "g" },
        { name: "Bread Crumbs", quantity: 1, unit: "cup" },
      ],

      steps: [
        "Boil potatoes.",
        "Mash potatoes smoothly.",
        "Stuff cheese inside.",
        "Shape into balls.",
        "Coat with bread crumbs.",
        "Deep fry until golden brown.",
        "Serve with ketchup.",
      ],
    },
  ];

  const [selected, setSelected] = useState([]);

  const handleCheck = (ingredient) => {
    if (selected.includes(ingredient)) {
      setSelected(selected.filter((item) => item !== ingredient));
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  const matchedRecipes = recipes.filter((recipe) =>
    recipe.ingredients.every((item) => selected.includes(item))
  );

  return (
    <>
      <Navbar />

      <div className="breadcrumb">
        Home / Ingredient Finder
      </div>

      <div className="finder-page">

        <div className="finder-header">
          <span>Smart Ingredient Matching</span>

          <h1>What's In My Fridge?</h1>

          <p>
            Select ingredients available in your kitchen and discover recipes
            you can cook instantly.
          </p>

          <div className="selection-info">
            <p className="selected-count">
              {selected.length} Ingredients Selected
            </p>

            <button
              className="clear-btn"
              onClick={() => setSelected([])}
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="ingredient-box">
          {ingredients.map((ingredient) => (
            <label
              key={ingredient}
              className="ingredient-chip"
            >
              <input
                type="checkbox"
                checked={selected.includes(ingredient)}
                onChange={() => handleCheck(ingredient)}
              />
              {ingredient}
            </label>
          ))}
        </div>

        <div className="results-section">
          <h2>Recipes You Can Cook Today</h2>

          <div className="recipe-results">

            {matchedRecipes.length > 0 ? (
              matchedRecipes.map((recipe) => (
                <div
                  key={recipe.name}
                  className="result-card"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                  />

                  <div className="result-content">
                    <h3>{recipe.name}</h3>

                    <p>
                      ⏱ {recipe.time} • ⭐ {recipe.rating} • {recipe.difficulty}
                    </p>

                    <p className="recipe-desc">
                      Delicious homemade recipe prepared using the ingredients
                      available in your kitchen.
                    </p>

                    <Link
                      to="/recipe-details"
                      state={{ recipe }}
                    >
                      <button>View Recipe</button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <h3>No Matching Recipes Found 🍽️</h3>

                <p>
                  Select the ingredients you have, and KitchenMate will
                  recommend recipes that you can cook instantly.
                </p>
              </div>
            )}

          </div>
        </div>

      </div>
    </>
  );
}

export default IngredientFinder;