import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully! Our coaching staff will reach out.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <div className="contact-grid">
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit" className="btn btn-yellow">Send Message</button>
            </form>
          </div>
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-block">
              <h4>Address</h4>
              <p>123 Muscle Avenue, Fitness District</p>
            </div>
            <div className="info-block">
              <h4>Opening Hours</h4>
              <p>Open 24 Hours / 7 Days a Week</p>
            </div>
          </div>
        </div>
        <div className="map-container">
          <iframe
            src="https://maps.google.com/maps?q=Ab%20Fitness%20First,%20Abbottabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gym Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;