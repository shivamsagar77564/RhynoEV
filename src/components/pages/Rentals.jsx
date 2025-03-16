import React from 'react';
import './Rentals.css';
import { FaAndroid, FaApple } from 'react-icons/fa';

const Rentals = () => {
  return (
    <div className="rentals">
      <header className="rentals-header">
        <h1>Rentals</h1>
      </header>

      <section className="rentals-info">
        <h2>Explore the roars of Rhyno at your own pace with our rental options!</h2>
        <p>
          Test the waters with our flexible rental model, available for a week or a month, allowing you to experience the Rhyno first hand before committing. Simply visit our authorized dealerships to unlock this opportunity.
        </p>
        <p>
          Additionally, we're redefining campus commuting with our rental fleet tailored for college students. Navigate your daily commute effortlessly by renting Rhyno vehicles on an hourly basis through our user-friendly mobile app. Embrace the freedom to ride and explore a new dimension in sustainable and convenient transportation.
        </p>
        <div className="app-buttons">
          <button className="app-button">
            <FaAndroid className="icon" /> Download our rental app: Android
          </button>
          <button className="app-button">
            <FaApple className="icon" /> Download our rental app: Apple
          </button>
        </div>
      </section>
    </div>
  );
};

export default Rentals;
