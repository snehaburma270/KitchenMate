import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setMessage("✅ Login Successful! (Frontend Demo)");
      console.log("Logged in:", email);
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <div
        className="dashboard"
        style={{
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <div
          className="recipe-card"
          style={{
            width: "460px",
            maxWidth: "100%",
            padding: "40px",
            background: "#fff",
            borderRadius: "18px",
          }}
        >
          <div
            className="dashboard-header"
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <span className="hero-tag">
              Welcome Back 👋
            </span>

            <h1
              style={{
                fontSize: "2.3rem",
                margin: "15px 0 10px",
              }}
            >
              Account Login
            </h1>

            <p
              style={{
                color: "#666",
              }}
            >
              Access your favourite recipes and
              continue your cooking journey.
            </p>
          </div>

          <form
            onSubmit={handleLoginSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div>
              <label
                style={{
                  fontWeight: "600",
                  color: "#7B564D",
                }}
              >
                Email Address
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="search-box"
                style={{
                  width: "100%",
                  marginTop: "8px",
                }}
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div>
              <label
                style={{
                  fontWeight: "600",
                  color: "#7B564D",
                }}
              >
                Password
              </label>

              <div
                style={{
                  position: "relative",
                  marginTop: "8px",
                }}
              >
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  required
                  placeholder="••••••••"
                  className="search-box"
                  style={{
                    width: "100%",
                    paddingRight: "45px",
                  }}
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <span
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "50%",
                    transform:
                      "translateY(-50%)",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                fontSize: ".9rem",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  style={{
                    accentColor: "#B96D5B",
                  }}
                />
                Remember Me
              </label>

              <a
                href="#"
                style={{
                  color: "#B96D5B",
                  textDecoration: "none",
                }}
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="primary-btn"
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "1rem",
              }}
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>

            {message && (
              <div
                style={{
                  background: "#EAF8EE",
                  color: "#2E7D32",
                  padding: "12px",
                  borderRadius: "10px",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                {message}
              </div>
            )}
          </form>

          <hr
            style={{
              margin: "30px 0",
              border: "none",
              borderTop:
                "1px solid #eee",
            }}
          />

          <p
            style={{
              textAlign: "center",
              color: "#666",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#B96D5B",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Register Here
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;