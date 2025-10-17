import React from "react";

const cakes = [
  {
    name: "Chocolate Dream",
    desc: "Rich & moist chocolate delight",
    img: "https://images.unsplash.com/photo-1609405451957-6240f73f4c3d?w=600",
  },
  {
    name: "Strawberry Bliss",
    desc: "Fresh cream with juicy berries",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
  },
  {
    name: "Vanilla Classic",
    desc: "Soft, sweet, and buttery perfection",
    img: "https://images.unsplash.com/photo-1612200024505-6d8473f71b96?w=600",
  },
  {
    name: "Red Velvet",
    desc: "Smooth, rich, and heavenly taste",
    img: "https://images.unsplash.com/photo-1603052875333-8a4f9b48d8cb?w=600",
  },
];

const Cakes = () => {
  return (
    <section id="cakes" className="cakes">
      <h2>Our Best Cakes</h2>
      <div className="cake-grid">
        {cakes.map((cake, i) => (
          <div key={i} className="cake-card">
            <img src={cake.img} alt={cake.name} />
            <h3>{cake.name}</h3>
            <p>{cake.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cakes;
