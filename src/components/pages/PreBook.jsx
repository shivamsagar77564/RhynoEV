import React from 'react';
import './PreBook.css';

const PreBook = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className="prebook-page">
      <header className="prebook-header">
        <h1>Pre-Book Your Rhyno</h1>
        <p>Be the first to experience the new Rhyno EV. Pre-book now!</p>
      </header>

      <section className="prebook-form-section">
        <form className="prebook-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter Your Name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter Your Email Id" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input type="tel" id="phone" name="phone"placeholder="Enter Your Phone Number" required />
          </div>
          <div className="form-group">
            <label htmlFor="model">Select Model</label>
            <select id="model" name="model" required>
              <option value="se03-lite">SE03 Lite</option>
              <option value="se03">SE03</option>
              <option value="se03-max">SE03 Max</option>
            </select>
          </div>
          <div className="payment-section">
            <h2>Payment Information</h2>
            <div className="form-group">
              <label htmlFor="cardNumber">Card Number</label>
              <input type="text" id="cardNumber" name="cardNumber" placeholder="Enter card number" required />
            </div>
            <div className="form-group">
              <label htmlFor="expiry">Expiry Date</label>
              <input type="text" id="expiry" name="expiry" placeholder="MM/YY" required />
            </div>
            <div className="form-group">
              <label htmlFor="cvv">CVV</label>
              <input type="text" id="cvv" name="cvv" placeholder="CVV" required />
            </div>
            <div className="form-group">
              <label htmlFor="paymentMethod">Payment Method</label>
              <select id="paymentMethod" name="paymentMethod" required>
                <option value="creditCard">Credit Card</option>
                <option value="debitCard">Debit Card</option>
                <option value="upi">UPI</option>
              </select>
            </div>
          </div>
          <button type="submit">Pre-Book Now</button>
        </form>
      </section>
    </div>
  );
};

export default PreBook;
