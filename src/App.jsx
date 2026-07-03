import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RecipeDetails from "./pages/RecipeDetails";
import IngredientFinder from "./pages/IngredientFinder";
import Favorites from "./pages/Favorites";

function NotFound() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#F7F3EE",
      }}
    >
      <h1
        style={{
          fontSize: "70px",
          color: "#B96D5B",
        }}
      >
        404
      </h1>

      <h2>Page Not Found</h2>

      <p>The page you're looking for doesn't exist.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/recipes"
        element={<Recipes />}
      />

      <Route
        path="/ingredient-finder"
        element={<IngredientFinder />}
      />

      <Route
        path="/recipe-details"
        element={<RecipeDetails />}
      />

      <Route
        path="/favorites"
        element={<Favorites />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* 404 Page */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;