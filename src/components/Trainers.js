import React from 'react';

const trainers = [
  {
    name: 'Hamza Salahudin',
    role: 'BodyBuilding Coach',
    experience: '10 Years Experience',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=400',
  },
  // Add more trainers here if needed
];

const Trainers = () => {
  return (
    <section id="trainers" className="container">
      <h2 className="section-title">Expert <span>Trainers</span></h2>
      <div className="cards-grid">
        {trainers.map((trainer, index) => (
          <div className="trainer-card" key={index}>
            <div className="trainer-img" style={{ backgroundImage: `url(${trainer.img})` }}></div>
            <div className="trainer-info">
              <h3>{trainer.name}</h3>
              <p>{trainer.role}</p>
              <span>{trainer.experience}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trainers;