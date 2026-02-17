import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Sending...');

    // Simulate an API call
    setTimeout(() => {
      // In a real application, you would send this data to a backend
      console.log('Form submitted:', formData);
      setFormStatus('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="contact-page-container">
      <div className="contact-content-wrapper">
        <h1 className="contact-heading">Get in Touch</h1>
        <p className="contact-intro">
          We'd love to hear from you. Send us a message or visit us at our location.
        </p>

        <div className="contact-grid">
          <div className="contact-form-container">
            <h2 className="section-title">Send a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-button" disabled={formStatus === 'Sending...'}>
                {formStatus || 'Send Message'}
              </button>
            </form>
          </div>

          <div className="contact-details-container">
            <h2 className="section-title">Our Details</h2>
            <div className="detail-item">
              <h3>Address</h3>
              <p>123 Bistro Avenue, Culinary City, 54321</p>
            </div>
            <div className="detail-item">
              <h3>Phone</h3>
              <p><a href="tel:+1234567890">123-456-7890</a></p>
            </div>
            <div className="detail-item">
              <h3>Email</h3>
              <p><a href="mailto:contact@burgerbistro.com">contact@burgerbistro.com</a></p>
            </div>
            <div className="map-container">
              {/* This is a placeholder for an embedded map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.684175317769!2d-73.98774138459468!3d40.74844097933092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25964d3f5e55b%3A0xc3b5d2d4c0d45f3c!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1628173458580!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;