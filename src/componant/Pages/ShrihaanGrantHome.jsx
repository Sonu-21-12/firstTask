// Home3.jsx

import React, { useEffect, useState } from "react";


const images = [
  "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop",
];

const ShrihaanGrantHome = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="home3">
      <div className="home3-container">
        
        {/* LEFT CONTENT */}
        <div className="home3-content">
          <h1>The Shrihaan Sahyog Grant</h1>

          <p>
            As a testament to our unwavering commitment to direct and impactful
            support, Adhishrihaan Foundation proudly offers the
            <span> “Shrihaan Sahyog” Grant.</span>
          </p>

          <p>
            This annual grant provides crucial, catalytic funding to 3-5
            carefully selected micro-NGOs that are undertaking powerful
            ground-level work but are often constrained by a lack of visibility
            or financial resources.
          </p>

          <button>Know More</button>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div className="home3-image">
          <img src={images[currentImage]} alt="Grant Support" />
        </div>
      </div>
    </section>
  );
};

export default ShrihaanGrantHome ;