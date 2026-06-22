import React from 'react';

const facilities = [
  'Modern Equipment',
  'Free Weights',
  'Cardio Area',
  'Sauna',
  'Recovery Zone',
  'Locker Rooms',
  'Parking',
  'Nutrition Bar',
];

const Facilities = () => {
  return (
    <section className="container">
      <h2 className="section-title">Our <span>Facilities</span></h2>
      <div className="facilities-grid">
        {facilities.map((facility, index) => (
          <div className="facility-card" key={index}>
            <h4>{facility}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;