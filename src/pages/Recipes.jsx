import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Recipes() {
  const [search, setSearch] = useState("");

  const recipes = [
    {
      name: "Paneer Butter Masala",
      time: "25 mins",
      difficulty: "Easy",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
      description:
        "Creamy North Indian curry prepared with paneer, butter and aromatic spices."
    },
    {
      name: "Veg Fried Rice",
      time: "20 mins",
      difficulty: "Medium",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
      description:
        "Quick restaurant-style fried rice loaded with vegetables."
    },
    {
      name: "Paneer Bhurji",
      time: "15 mins",
      difficulty: "Easy",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
      description:
        "Soft scrambled paneer cooked with onions, tomatoes and spices."
    },
    {
      name: "Cheese Potato Balls",
      time: "30 mins",
      difficulty: "Easy",
      rating: "4.6",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
      description:
        "Crispy potato balls stuffed with gooey cheese."
    },
    {
      name: "Margherita Pizza",
      time: "35 mins",
      difficulty: "Medium",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      description:
        "Classic Italian pizza with mozzarella and basil."
    },
    {
      name: "Creamy White Sauce Pasta",
      time: "20 mins",
      difficulty: "Easy",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800",
      description:
        "Rich creamy pasta tossed with herbs and vegetables."
    },
    {
      name: "Veg Burger",
      time: "15 mins",
      difficulty: "Easy",
      rating: "4.5",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      description:
        "Crispy vegetable burger with cheese and fresh veggies."
    },
    {
      name: "Chocolate Pancakes",
      time: "18 mins",
      difficulty: "Easy",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=800",
      description:
        "Soft fluffy pancakes served with chocolate syrup."
    }
  ];

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-header">

          <span className="hero-tag">
            Explore KitchenMate
          </span>

          <h1>Discover Amazing Recipes</h1>

          <p>
            Search your favorite meals and start cooking delicious food today.
          </p>

          <input
            type="text"
            placeholder="Search recipes..."
            className="search-box"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h2>150+</h2>
            <p>Recipes</p>
          </div>

          <div className="stat-card">
            <h2>50+</h2>
            <p>Cooking Guides</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Recipe Match</p>
          </div>

          <div className="stat-card">
            <h2>10+</h2>
            <p>Categories</p>
          </div>

          <div className="stat-card">
            <h2>15 Min</h2>
            <p>Average Time</p>
          </div>

          <div className="stat-card">
            <h2>4.9★</h2>
            <p>User Rating</p>
          </div>

        </div>

        <h2 className="section-title">
          ⭐ Featured Recipe
        </h2>

        <div className="featured-recipe">

          <div className="featured-content">

            <span>Chef's Recommendation</span>

            <h2>Paneer Butter Masala</h2>

            <p>
              Rich, creamy and packed with authentic Indian flavours.
              One of KitchenMate's most loved recipes.
            </p>

            <Link
              to="/ingredient-finder"
            >
              <button className="view-btn">
                Cook Now
              </button>
            </Link>

          </div>

          <img
            src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1200"
            alt="Paneer Butter Masala"
          />

        </div>

        <h2 className="section-title">
          Trending Recipes
        </h2>

        <div className="dashboard-cards">

          {filteredRecipes.map((recipe) => (

            <div
              className="recipe-card"
              key={recipe.name}
            >

              <img
                src={recipe.image}
                alt={recipe.name}
              />

              <div className="recipe-content">

                <h3>{recipe.name}</h3>

                <p>
                  ⏱ {recipe.time}
                </p>

                <p>
                  ⭐ {recipe.rating}
                </p>

                <p>
                  Difficulty : {recipe.difficulty}
                </p>

                <p className="recipe-desc">
                  {recipe.description}
                </p>

                <Link
                  to="/ingredient-finder"
                >
                  <button className="view-btn">
                    Explore
                  </button>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default Recipes;