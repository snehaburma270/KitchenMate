import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">
        <h2>🍳 KitchenMate</h2>

        <p>
          Cook smarter with ingredients you already have.
          Discover recipes, save your favorites, and enjoy
          delicious homemade meals every day.
        </p>
      </div>

      <div className="footer-links">
        <h4>Quick Links</h4>

        <Link to="/">Home</Link>

        <Link to="/recipes">Recipes</Link>

        <Link to="/ingredient-finder">
          Ingredient Finder
        </Link>

        <Link to="/login">Login</Link>
      </div>

      <div className="footer-contact">
        <h4>Contact</h4>

        <p>📧 support@kitchenmate.com</p>

        <p>📍 India</p>

        <p>🍽️ Made with ❤️ for food lovers</p>
      </div>

    </footer>
  );
}

export default Footer;