// Event.jsx

import React, { useState, useEffect } from "react";
// import "./Event.css";

const eventsData = [
  {
    title: "Mega Health Checkup Camp",
    date: "11-09-2025",
    location: "Faidan, chd",
    organization: "Don Bosco Navjeevan Society",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1400&auto=format&fit=crop",
    description:
      "India faces significant healthcare challenges, particularly in rural and underserved areas.",
  },

  {
    title: "Women Empowerment Drive",
    date: "18-10-2025",
    location: "Delhi",
    organization: "Women Care Foundation",
    category: "Women Welfare",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop",
    description:
      "Programs focused on skill development and self-employment opportunities for women.",
  },

  {
    title: "Tree Plantation Campaign",
    date: "25-11-2025",
    location: "Noida",
    organization: "Green Earth NGO",
    category: "Environment",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1400&auto=format&fit=crop",
    description:
      "A community-driven initiative promoting environmental awareness.",
  },
];

/* DUPLICATE FIRST SLIDE */
const sliderData = [...eventsData, eventsData[0]];

const Event = () => {
  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState(true);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // LOOP EFFECT
  useEffect(() => {
    if (current === eventsData.length) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(0);
      }, 1500);

      setTimeout(() => {
        setTransition(true);
      }, 1600);
    }
  }, [current]);

  return (
    <section className="event-section">
      
      {/* HEADING */}
     

      {/* SLIDER */}
      <div className="event-wrapper">
        <div
          className="event-slider"
          style={{
            transform: `translateX(-${current * 100}%)`,
            transition: transition
              ? "transform 1.5s ease-in-out"
              : "none",
          }}
        >
          {sliderData.map((event, index) => (
            <div className="event-card" key={index}>
              
              {/* IMAGE */}
              <div className="event-image">
                <img src={event.image} alt={event.title} />
              </div>

              {/* CONTENT */}
              <div className="event-content">
                <h2>{event.title}</h2>

                <div className="event-info">
                  <span>📅 {event.date}</span>
                  <span>📍 {event.location}</span>
                  <span>🏢 {event.organization}</span>
                </div>

                <div className="event-tags">
                  <button>Past Events</button>
                  <button>{event.category}</button>
                </div>

                <p>{event.description}</p>

                <a href="/">Read More</a>
              </div>
            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="dots">
          {eventsData.map((_, index) => (
            <span
              key={index}
              className={
                current % eventsData.length === index
                  ? "dot active-dot"
                  : "dot"
              }
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Event;