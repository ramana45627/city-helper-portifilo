import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [rating, setRating] = useState(0);

  return (
    <div className="home-container">

      {/* ================= HERO SECTION ================= */}
      <section
        className="hero-section"
        style={{
          backgroundImage:
            "url('https://media.gettyimages.com/id/1408412207/photo/preparing-the-vegetables-for-the-soup-kitchen.jpg')",
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>
            Welcome to <span>CityHelper</span>
          </h1>

          <p>Your all-in-one support system for city services and travel needs.</p>

          <Link to="#services" className="hero-btn">
            Explore Services
          </Link>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="about-section" id="about">
        <h2>About CityHelper</h2>
        <p>
          CityHelper is a smart platform to assist with travel, bills, routes,
          emergency help and other daily city needs. We make your city life
          simple and fast.
        </p>
      </section>

      {/* ================= OUR SERVICES ================= */}
      <section className="services-section" id="services">
        <h2>Our Services</h2>

        <div className="services-grid">

          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3593/3593865.png" alt="Bill" />
            <h3>Bill Payments</h3>
            <p>Pay electricity, water, broadband & other bills in seconds.</p>
          </div>

          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/854/854929.png" alt="Travel" />
            <h3>Travel Assistance</h3>
            <p>Find taxi info, bus routes, train timings & tourist spots.</p>
          </div>

          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/599/599502.png" alt="Local help" />
            <h3>Local Help</h3>
            <p>Find electricians, plumbers, carpenters & more instantly.</p>
          </div>

          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2791/2791390.png" alt="Gov" />
            <h3>Government Services</h3>
            <p>Access govt documents, certificates & application links.</p>
          </div>

        </div>
      </section>

      {/* ================= TRAVEL SECTION ================= */}
      <section className="travel-section" id="travel">
        <h2>Travel Guide</h2>

        <div className="travel-wrapper">

          <div className="travel-card">
            <h3>🚕 Taxi Information</h3>
            <p>Find cab services, auto fare details & travel estimates.</p>
          </div>

          <div className="travel-card">
            <h3>🚌 Bus Routes</h3>
            <p>Check bus numbers, route maps and arrival timings.</p>
          </div>

          <div className="travel-card">
            <h3>🚆 Train Timings</h3>
            <p>Local train schedules and nearest station details.</p>
          </div>

          <div className="travel-card">
            <h3>📍 Tourist Attractions</h3>
            <p>Explore top-rated tourist spots and city highlights.</p>
          </div>

        </div>
      </section>

      {/* ================= RATING SECTION ================= */}
      <section className="rating-section" id="rating">
        <h2>Rate Our Service</h2>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={rating >= num ? "star filled" : "star"}
              onClick={() => setRating(num)}
            >
              ★
            </span>
          ))}
        </div>

        {rating > 0 && <p className="rating-text">You rated: {rating} / 5 ⭐</p>}
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-content">
          <h3>CityHelper</h3>
          <p>Making your city life smarter & faster.</p>

          <div className="footer-links">
            <a
              href="https://www.instagram.com/ramana_skillshot100"
              target="_blank"
            >
              Instagram
            </a>

            <a
              href="https://www.linkedin.com/in/ramana-skillshot100"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>

          <p>© {new Date().getFullYear()} CityHelper. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
