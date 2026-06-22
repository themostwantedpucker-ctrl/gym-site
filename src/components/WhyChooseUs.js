import React from 'react';

const WhyChooseUs = () => {
  const features = [
    { title: 'Elite Equipment', desc: 'Latest high-end fitness machines.' },
    { title: 'Expert Trainers', desc: 'Certified professionals focused on you.' },
    { title: 'Flexible Schedule', desc: 'Open 24/7 around your life.' },
    { title: 'Personalized Plans', desc: 'Training tailored strictly to your goals.' },
    { title: 'Nutrition Support', desc: 'Expert meal guidance included.' },
    { title: 'Results Driven', desc: 'Track metrics and progress effectively.' },
  ];

  return (
    <section style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <h2 className="section-title">Why Choose <span>Us</span></h2>
        <div className="cards-grid">
          {features.map((item, index) => (
            <div className="card" key={index}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;