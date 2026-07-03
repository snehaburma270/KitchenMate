import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            🍽 Smart Recipe Discovery Platform
          </span>

          <h1>
            Cook Better With
            <br />
            Ingredients You Already Have
          </h1>

          <p>
            KitchenMate helps you discover delicious recipes,
            reduce food waste, plan meals, and cook confidently
            using ingredients already available in your kitchen.
          </p>

          <div className="hero-buttons">

            <Link to="/recipes">
              <button className="primary-btn">
                Explore Recipes
              </button>
            </Link>

            <Link to="/ingredient-finder">
              <button className="secondary-btn">
                Find Recipes
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200"
            alt="KitchenMate"
          />

        </div>

      </section>

      {/* STATS */}

      <section className="stats-section">

        <div className="stats-grid">

          <div className="stat-card">
            <h2>100+</h2>
            <p>Recipes</p>
          </div>

          <div className="stat-card">
            <h2>25+</h2>
            <p>Ingredients</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Recipe Match Accuracy</p>
          </div>

          <div className="stat-card">
            <h2>5 Min</h2>
            <p>Average Search Time</p>
          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="how-it-works">

        <h2>How KitchenMate Works</h2>

        <div className="steps">

          <div className="step">

            <span>01</span>

            <h3>Select Ingredients</h3>

            <p>
              Pick the ingredients that are already
              available in your kitchen.
            </p>

          </div>

          <div className="step">

            <span>02</span>

            <h3>Discover Recipes</h3>

            <p>
              KitchenMate instantly finds recipes
              matching your selected ingredients.
            </p>

          </div>

          <div className="step">

            <span>03</span>

            <h3>Cook Step-by-Step</h3>

            <p>
              Follow detailed cooking instructions,
              ingredient quantities and serving sizes.
            </p>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE */}

      <section className="how-it-works">

        <h2>Why Choose KitchenMate?</h2>

        <div className="steps">

          <div className="step">
            <span>⭐</span>

            <h3>Smart Matching</h3>

            <p>
              Find recipes based on ingredients
              available in your fridge.
            </p>

          </div>

          <div className="step">

            <span>🥗</span>

            <h3>Healthy Choices</h3>

            <p>
              Discover homemade recipes that are
              healthier than ordering food.
            </p>

          </div>

          <div className="step">

            <span>⏱</span>

            <h3>Save Time</h3>

            <p>
              Spend less time searching and more
              time enjoying your meals.
            </p>

          </div>

        </div>

      </section>

      {/* POPULAR RECIPES */}

      <section className="recipes">

        <h2>Popular Recipes</h2>

        <div className="recipe-grid">

          <div className="recipe-card">

            <img
              src="https://images.unsplash.com/photo-1628294895950-9805252327bc?w=800"
              alt="Paneer Butter Masala"
            />

            <div className="recipe-content">

              <h3>Paneer Butter Masala</h3>

              <p>25 Minutes • Easy</p>

              <Link to="/recipes">
                <button className="primary-btn">
                  View Recipe
                </button>
              </Link>

            </div>

          </div>

          <div className="recipe-card">

            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
              alt="Pizza"
            />

            <div className="recipe-content">

              <h3>Margherita Pizza</h3>

              <p>35 Minutes • Medium</p>

              <Link to="/recipes">
                <button className="primary-btn">
                  View Recipe
                </button>
              </Link>

            </div>

          </div>
                    <div className="recipe-card">

            <img
              src="https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800"
              alt="Creamy Pasta"
            />

            <div className="recipe-content">

              <h3>Creamy Pasta</h3>

              <p>20 Minutes • Easy</p>

              <Link to="/recipes">
                <button className="primary-btn">
                  View Recipe
                </button>
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}

      <section className="how-it-works">

        <h2>What Our Users Say</h2>

        <div className="steps">

          <div className="step">

            <span>⭐ ⭐ ⭐ ⭐ ⭐</span>

            <p>
              "KitchenMate helped me cook amazing meals
              without buying extra ingredients."
            </p>

            <h3>- Priya</h3>

          </div>

          <div className="step">

            <span>⭐ ⭐ ⭐ ⭐ ⭐</span>

            <p>
              "The ingredient finder is incredibly useful.
              I reduced food waste significantly."
            </p>

            <h3>- Rahul</h3>

          </div>

          <div className="step">

            <span>⭐ ⭐ ⭐ ⭐ ⭐</span>

            <p>
              "Simple interface and delicious recipes.
              Highly recommended!"
            </p>

            <h3>- Sneha</h3>

          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="hero" style={{ marginTop: "80px" }}>

        <div className="hero-content">

          <span className="hero-tag">
            Ready To Start Cooking?
          </span>

          <h1>
            Find Delicious Recipes
            <br />
            In Seconds
          </h1>

          <p>
            Explore recipes based on ingredients you already
            have and make every meal special with KitchenMate.
          </p>

          <div className="hero-buttons">

            <Link to="/ingredient-finder">
              <button className="primary-btn">
                Find Recipes
              </button>
            </Link>

            <Link to="/recipes">
              <button className="secondary-btn">
                Explore Recipes
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200"
            alt="Cooking"
          />

        </div>

      </section>

      <Footer />

    </>
  );
}

export default Home;