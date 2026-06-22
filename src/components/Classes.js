import React from 'react';

const classesData = [
  { title: 'Strength Training', desc: 'Build foundational muscle mass.', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400' },
  { title: 'HIIT', desc: 'Burn calories at blazing speed.', img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=400' },
  { title: 'Cross Training', desc: 'Full-body metabolic conditioning.', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=400' },
  { title: 'Yoga', desc: 'Flexibility, core stabilization, & recovery.', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400' },
  { title: 'Boxing', desc: 'Build elite muscular endurance.', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=400' },
  { title: 'Personal Training', desc: 'Bespoke one-on-one tailored coaching.', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400' },
];

const Classes = () => {
  return (
    <section id="classes" className="container">
      <h2 className="section-title">Our <span>Classes</span></h2>
      <div className="cards-grid">
        {classesData.map((cls, index) => (
          <div
            key={index}
            className="class-card"
            style={{ backgroundImage: `url(${cls.img})` }}
          >
            <div className="class-content">
              <h3>{cls.title}</h3>
              <p>{cls.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Classes;