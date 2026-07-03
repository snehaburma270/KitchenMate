import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setMessage(
        "✅ Account Created Successfully! (Frontend Demo)"
      );

      console.log(name, email);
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
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          className="recipe-card"
          style={{
            width: "500px",
            maxWidth: "100%",
            padding: "40px",
            borderRadius: "18px",
            background: "#fff",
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
              Join KitchenMate 🍳
            </span>

            <h1
              style={{
                marginTop: "15px",
                marginBottom: "10px",
              }}
            >
              Create Account
            </h1>

            <p style={{ color: "#666" }}>
              Join thousands of food lovers and
              discover recipes instantly.
            </p>
          </div>

          <form
            onSubmit={handleRegisterSubmit}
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
                Full Name
              </label>

              <input
                type="text"
                required
                className="search-box"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                style={{
                  width: "100%",
                  marginTop: "8px",
                }}
              />
            </div>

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
                className="search-box"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                style={{
                  width: "100%",
                  marginTop: "8px",
                }}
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
                  className="search-box"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  style={{
                    width: "100%",
                    paddingRight: "45px",
                  }}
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
                  }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div>
              <label
                style={{
                  fontWeight: "600",
                  color: "#7B564D",
                }}
              >
                Confirm Password
              </label>

              <div
                style={{
                  position: "relative",
                  marginTop: "8px",
                }}
              >
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  required
                  className="search-box"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  style={{
                    width: "100%",
                    paddingRight: "45px",
                  }}
                />

                <span
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "50%",
                    transform:
                      "translateY(-50%)",
                    cursor: "pointer",
                  }}
                >
                  {showConfirmPassword
                    ? "🙈"
                    : "👁️"}
                </span>
              </div>
            </div>

            <label
              style={{
                display: "flex",
                gap: "10px",
                cursor: "pointer",
                color: "#666",
              }}
            >
              <input
                type="checkbox"
                required
                style={{
                  accentColor: "#B96D5B",
                }}
              />

              I agree to the Terms &
              Conditions.
            </label>

            <button
              className="primary-btn"
              type="submit"
              style={{
                width: "100%",
                padding: "14px",
              }}
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

            {message && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "12px",
                  borderRadius: "10px",
                  background: "#EAF8EE",
                  color: "#2E7D32",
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
              borderTop: "1px solid #eee",
            }}
          />

          <p
            style={{
              textAlign: "center",
              color: "#666",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#B96D5B",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Sign In Here
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;