import  { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-hero full-width">
        <div className="container">
          <h1 className="page-title fade-in-up">Get In Touch</h1>
          <p className="page-subtitle fade-in-up">
            Have questions about our luxury vehicles? We're here to help you find your dream car.
          </p>
        </div>
      </div>

      <div className="contact-content full-width">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info slide-in-left">
              <h2>Contact Information</h2>
              <p>Reach out to us through any of the following channels:</p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="method-details">
                    <h4>Visit Our Showroom</h4>
                    <p>123 Luxury Avenue<br />Velachery</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="method-details">
                    <h4>Call Us</h4>
                    <p>+91 9876543210<br />Mon-Sun: 9AM - 8PM</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="method-details">
                    <h4>Email Us</h4>
                    <p>info@rammotors.com<br />support@rammotors.com</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="method-details">
                    <h4>Business Hours</h4>
                    <p>Monday - Friday: 9AM - 8PM<br />Saturday - Sunday: 10AM - 6PM</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-container slide-in-right">
              <div className="contact-form-card">
                <h2>Send us a Message</h2>
                <p>Fill out the form below and our team will contact you shortly.</p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="test-drive">Schedule Test Drive</option>
                      <option value="pricing">Pricing Inquiry</option>
                      <option value="service">Service & Maintenance</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                      rows="6"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    <i className="fas fa-paper-plane"></i>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="map-section zoom-in">
            <h2>Find Our Showroom</h2>
            <div className="map-placeholder">
              <i className="fas fa-map-marked-alt"></i>
              <h3>Ram Motors Showroom</h3>
              <p>123 Luxury Avenue, Velachery</p>
              <button className="btn-directions">
                <i className="fas fa-directions"></i>
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;