// src/pages/SignupPage.jsx
import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, Link } from "react-router-dom";
import "./SignupPage.css"; // 👈 Import CSS for background

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // 🚫 Block signup if fields are empty
    if (!email || !password) {
      setError("Please fill in both email and password");
      return;
    }

    // Try to sign up first
    const { error: signupError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signupError) {
      if (signupError.message.includes("User already registered")) {
        // 👉 If user exists, try signing in
        const { error: signinError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signinError) {
          setError("Wrong password for existing account");
        } else {
          navigate("/home"); // ✅ Existing user logs in successfully
        }
      } else {
        setError(signupError.message);
      }
    } else {
      navigate("/home"); // ✅ New user signed up successfully
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Classroom App Signup</h2>
        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Sign Up</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <p>
          Already have an account? <Link to="/signin">Sign in here</Link>
        </p>
      </div>
    </div>
  );
}
