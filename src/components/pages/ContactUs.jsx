import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-us">
      <header className="contact-header">
        <h1>Contact Us</h1>
      </header>

      <section className="contact-map">
        <h2>Our Location</h2>
        <iframe
          title="Rhyno Wheels Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.7528484129726!2d72.6288160144428!3d23.230739714936468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b2d7dfb5d33%3A0x3b9a9f6fd56d8c3b!2sPandit%20Deendayal%20Energy%20University%20(PDEU)!5e0!3m2!1sen!2sin!4v1627640788837!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

      <section className="contact-details">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Email: <a href="mailto:info@rhyno.in">info@rhyno.in</a></p>
          <p>Phone: <a href="tel:+919023987528">+91-9023987528</a></p>
          <p>Address: Rhyno Wheels Private Limited, Near UG Hostel Gate #2, Behind PDEU, Raisan, Gandhinagar, Gujarat, India.</p>
        </div>

        <div className="contact-form">
          <h2>Contact Form</h2>
          <form>
            <div className="form-group">
              <label htmlFor="name" className='name'>Name</label>
              <input type="text" id="name" name="name" placeholder='Enter Your Name'required />
            </div>
            <div className="form-group">
              <label htmlFor="email" className='name'>Email</label>
              <input type="email" id="email" name="email" placeholder='Enter Your Email Id' required />
            </div>
            <div className="form-group">
              <label htmlFor="message" className='name'>Message</label>
              <textarea id="message" name="message" rows="5" placeholder='Enter Text Messages' required></textarea>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
