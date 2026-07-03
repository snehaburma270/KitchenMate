import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <div className="logo">
          🍳 KitchenMate
        </div>
      </Link>

      <ul className="nav-links">
        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active-link" : ""}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/recipes"
            className={location.pathname === "/recipes" ? "active-link" : ""}
          >
            Recipes
          </Link>
        </li>

        <li>
          <Link
            to="/ingredient-finder"
            className={
              location.pathname === "/ingredient-finder"
                ? "active-link"
                : ""
            }
          >
            Ingredient Finder
          </Link>
        </li>

        <li>
          <Link
            to="/favorites"
            className={
              location.pathname === "/favorites"
                ? "active-link"
                : ""
            }
          >
             Favorites
          </Link>
        </li>
      </ul>

      <div
        style={{
          display: "flex",
          gap: "12px",
        }}
      >
        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="primary-btn">
            Register
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;