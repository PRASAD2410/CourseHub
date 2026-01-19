import React from 'react';
import './Home.css';

export const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to CourseHub</h1>
        <p>Learn from the best courses available online</p>
        <div className="cta-buttons">
          <a href="/courses" className="cta-btn primary">Browse Courses</a>
          <a href="/user-signup" className="cta-btn secondary">Get Started</a>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose CourseHub?</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>Wide Selection</h3>
            <p>Explore hundreds of courses in various categories</p>
          </div>
          <div className="feature">
            <h3>Expert Instructors</h3>
            <p>Learn from industry professionals with years of experience</p>
          </div>
          <div className="feature">
            <h3>Affordable Pricing</h3>
            <p>Get quality education at competitive prices</p>
          </div>
          <div className="feature">
            <h3>Learn at Your Pace</h3>
            <p>Complete courses on your own schedule</p>
          </div>
        </div>
      </div>
    </div>
  );
};
