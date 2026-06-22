import React from 'react';

const galleryItems = [
  {
    before: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=200',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=200',
    title: 'Lost 20kg in 6 Months',
  },
  // Add more items as needed
];

const Gallery = () => {
  return (
    <section style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <h2 className="section-title">Transformation <span>Gallery</span></h2>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div className="gallery-item" key={index}>
              <div className="gallery-img">
                <img src={item.before} alt="Before" />
                <img src={item.after} alt="After" />
              </div>
              <div className="gallery-info">
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;