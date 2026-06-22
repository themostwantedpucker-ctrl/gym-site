import React from 'react';

const Testimonials = () => {
  return (
    <section id="testimonials" style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <h2 className="section-title">Client <span>Testimonials</span></h2>
        <div className="testimonial-slider">
          <div className="stars">★★★★★</div>
          <p>"The best gym I've ever joined. The trainers genuinely care about your performance and recovery."</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;