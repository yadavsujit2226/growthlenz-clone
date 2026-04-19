import React from 'react';

const industries = [
  { id: 1, name: 'Cement', image: 'cement.jpg',desc: 'Leather detail shoulder contrastic colour contour stunning silhouette working peplum.' },
  { id: 2, name: 'Mining', image: 'mining.jpg',desc:'Performance is optimized, lifespan extended, and downtime reduced for efficient operations.' },
  { id: 3, name: 'Pharma', image: 'pharma.jpg',desc:'Precision, reliability, and efficiency are enhanced while ensuring compliance.' },
  { id: 4, name: 'FMCG', image: 'fmcg.jpg',desc:'Hygiene is maintained and compliance ensured while minimizing downtime.' },
  { id: 5, name: 'Energy & Fuel', image: 'energy.jpg',desc:'Manage asset life cycle with our tailored solutions' },
  { id: 6, name: 'Electronics', image: 'electronics1.jpg',desc:'Enabling enterprises with strategic aftermarket solutions' },
];

const Industries = () => {
  return (
        <section className="industries-container">
      <h2 className="industries-title">Industries we support</h2>
      <div className="industries-grid">
        {industries.map((item) => (
          <div key={item.id} className="industry-card">
            <div className="image-wrapper">
              <img src={item.image} alt={item.name} />
              
              {/* Hover Overlay Content */}
              <div className="hover-overlay">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <a href="#" className="learn-more">Learn More</a>
              </div>
            </div>
            
            {/* Default Label (Jo hover par chhup jayega) */}
            <div className="industry-label">
              {item.name}
            </div>
          </div>
        ))}
      </div>
    </section>

  );
};

export default Industries;