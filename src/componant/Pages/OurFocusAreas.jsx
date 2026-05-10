

import React from "react";


const focusData = [
  {
    title: "Woman and Child Welfare",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
    large: true,
  },
  {
    title: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1584516150909-c43483ee7935?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Skill Development",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Animal Welfare",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Elderly Care",
    image:
      "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Environment",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop",
  },
];

const FocusArea = () => {
  return (
    <section className="focus-area">
      <div className="focus-heading">
        <h1>OUR FOCUS AREAS</h1>
        <h3>TOUCHING LIVES WITH COMPASSION</h3>
      </div>

      <div className="focus-grid">
        {/* LEFT BIG CARD */}
        <div
          className="focus-card big-card"
          style={{
            backgroundImage: `url(${focusData[0].image})`,
          }}
        >
          <div className="overlay"></div>
          <h2>{focusData[0].title}</h2>
        </div>

        {/* RIGHT GRID */}
        <div className="right-grid">
          {focusData.slice(1).map((item, index) => (
            <div
              className="focus-card"
              key={index}
              style={{
                backgroundImage: `url(${item.image})`,
              }}
            >
              <div className="overlay"></div>
              <h2>{item.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusArea;