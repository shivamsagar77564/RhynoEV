import React, { useState } from 'react';
import './BuyNow.css';

const BuyNow = () => {
  const [paymentType, setPaymentType] = useState('');

  const handlePaymentTypeChange = (event) => {
    setPaymentType(event.target.value);
  };

  return (
    <div className="buy-now-page">
      <h1>Buy Now</h1>
      <form className="buy-now-form">
        <div className="form-group">
          <label htmlFor="name">Full Name:</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number:</label>
          <input type="tel" id="phone" name="phone" required />
        </div>
        <div className="form-group">
          <label htmlFor="address">Address:</label>
          <textarea id="address" name="address" required></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="model">Select Model:</label>
          <select id="model" name="model" required>
            <option value="se03-lite">Rhyno SE03 Lite</option>
            <option value="se03">Rhyno SE03</option>
            <option value="se03-max">Rhyno SE03 Max</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="payment-type">Payment Type:</label>
          <select id="payment-type" name="payment-type" onChange={handlePaymentTypeChange} required>
            <option value="">Select Payment Type</option>
            <option value="credit-card">Credit Card</option>
            <option value="debit-card">Debit Card</option>
            <option value="net-banking">Net Banking</option>
            <option value="upi">UPI</option>
          </select>
        </div>
        {paymentType === 'credit-card' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="cc-number">Credit Card Number:</label>
              <input type="text" id="cc-number" name="cc-number" required />
            </div>
            <div className="form-group">
              <label htmlFor="cc-expiry">Expiry Date:</label>
              <input type="text" id="cc-expiry" name="cc-expiry" required />
            </div>
            <div className="form-group">
              <label htmlFor="cc-cvv">CVV:</label>
              <input type="text" id="cc-cvv" name="cc-cvv" required />
            </div>
          </div>
        )}
        {paymentType === 'debit-card' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="dc-number">Debit Card Number:</label>
              <input type="text" id="dc-number" name="dc-number" required />
            </div>
            <div className="form-group">
              <label htmlFor="dc-expiry">Expiry Date:</label>
              <input type="text" id="dc-expiry" name="dc-expiry" required />
            </div>
            <div className="form-group">
              <label htmlFor="dc-cvv">CVV:</label>
              <input type="text" id="dc-cvv" name="dc-cvv" required />
            </div>
          </div>
        )}
        {paymentType === 'net-banking' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="bank-name">Bank Name:</label>
              <input type="text" id="bank-name" name="bank-name" required />
            </div>
            <div className="form-group">
              <label htmlFor="account-number">Account Number:</label>
              <input type="text" id="account-number" name="account-number" required />
            </div>
            <div className="form-group">
              <label htmlFor="ifsc">IFSC Code:</label>
              <input type="text" id="ifsc" name="ifsc" required />
            </div>
          </div>
        )}
        {paymentType === 'upi' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="upi-id">UPI ID:</label>
              <input type="text" id="upi-id" name="upi-id" required />
            </div>
          </div>
        )}
        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
};

export default BuyNow;
