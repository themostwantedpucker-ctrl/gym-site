import React from 'react';

const About = () => {
  return (
    <section id="about" className="container">
      <div className="about-grid">
        <div className="about-img">
          <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600" alt="Gym Interior" />
        </div>
        <div className="about-content">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>About Our <span>Gym</span></h2>
          <h3>Built To Push Boundaries</h3>
          <p>We provide everything you need to reach your peak physical state under one massive roof.</p>
          <ul className="features-list">
            <li><span>✓</span> Strength Training</li>
            <li><span>✓</span> Weight Loss Programs</li>
            <li><span>✓</span> Cardio Zone</li>
            <li><span>✓</span> Functional Fitness</li>
            <li><span>✓</span> Personal Coaching</li>
            <li><span>✓</span> Nutrition Plans</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;