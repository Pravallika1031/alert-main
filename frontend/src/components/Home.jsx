import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Header Section */}
      <header className="home-header">
        <h1>🍽️ AlertMeal</h1>
        <p className="tagline">Your Personal Smart Meal Reminder</p>
      </header>

      {/* About Section */}
      <section className="about-section">
        <h2>💡 Why AlertMeal?</h2>
        <p>
          In today’s busy life, we often forget to eat on time — leading to 
          irregular meal patterns and health issues. <strong>AlertMeal</strong> 
          helps you stay on track by reminding you when it’s time to eat, 
          learning your habits, and nudging you before you skip a meal.
        </p>
        <p>
          This keeps your energy levels stable, improves focus, and supports a 
          healthier lifestyle.
        </p>
      </section>

      {/* Buttons */}
      <div className="home-buttons">
        <button onClick={() => navigate("/login")}>Login</button>
        <button onClick={() => navigate("/register")}>Register</button>
       {/* <button onClick={() => navigate("/dashboard")}>Dashboard</button> */}
      </div>
    </div>
  );
}
 