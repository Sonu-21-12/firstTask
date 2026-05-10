import React, { useEffect, useState } from "react";
import FocusArea from "./OurFocusAreas";
import ShrihaanGrantHome from "./ShrihaanGrantHome";
import Event from "./Event";


const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop",
    
  },
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop",
    
  },
  {
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto Slide Every 10 Seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    },2000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <>
    <section className="hero">
      {/* Background Slides */}
     {slides.map((slide, index) => {
  let position = "nextSlide";

  if (index === currentSlide) {
    position = "activeSlide";
  }

  if (
    index ===
    (currentSlide - 1 + slides.length) % slides.length
  ) {
    position = "lastSlide";
  }

  return (
    <div
      key={index}
      className={`slide ${position}`}
      style={{
        backgroundImage: `url(${slide.image})`,
      }}
    ></div>
  );
})}

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>{slides[currentSlide].title}</h1>

        <div className="bottom-content">
          <div className="left-buttons">
            <button>KNOW MORE</button>
            <button>VOLUNTEER</button>
          </div>

          <div className="right-button">
            <button>DONATE</button>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button className="arrow left-arrow" onClick={prevSlide}>
        &#10094;
      </button>

      <button className="arrow right-arrow" onClick={nextSlide}>
        &#10095;
      </button>
    </section>
     <section className="homeone-section">
      <div className="top-strip">
        <h2>
          Empowering Those Who Empower Others: Investing in Grassroots,
          Investing in India’s Future.
        </h2>
      </div>

      <div className="content-wrapper">
        <p>
          At Adhishrihaan Foundation, we believe true transformation begins at
          the roots. We are the steadfast support system for the unsung heroes
          of community development: grassroots NGOs, nurturing their vital work
          with unwavering care and commitment.
        </p>

        <div className="action-buttons">
          <a href="/">DISCOVER OUR IMPACT</a>
          <span>|</span>
          <a href="/">SUPPORT OUR MISSION</a>
        </div>
      </div>
    </section>

     <section className="homeTwo">
      <div className="homeTwo-heading">
        <h1>WHAT WE DO</h1>
        <h3>OUR PILLARS OF SUPPORT</h3>
      </div>

      <div className="pillar-container">
        {/* ITEM 1 */}
        <div className="pillar-item">
          <div className="pillar-title">
            <h2>
              CAPACITY
              <br />
              BUILDING
            </h2>
          </div>

          <div className="pillar-content">
            <p>
              We offer tailored training programs, essential funding
              assistance, and critical technological support to enhance the
              operational efficiency and program effectiveness of our partner
              NGOs. This includes workshops on project management, financial
              literacy, fundraising strategies, and digital tools. We believe in
              strengthening their internal capabilities so they can serve their
              communities even better.
            </p>

            <h4>
              Care in Action: Providing the tools and knowledge that empower
              grassroots leaders to sustain their vital work, ensuring their
              dedication translates into lasting impact.
            </h4>
          </div>
        </div>

        {/* ITEM 2 */}
        <div className="pillar-item">
          <div className="pillar-title">
            <h2>VISIBILITY</h2>
          </div>

          <div className="pillar-content">
            <p>
              We are dedicated to amplifying the impactful stories of these
              silent warriors. We help them effectively communicate their
              achievements, document their journeys, and gain the recognition
              they truly deserve through strategic communication and media
              outreach. This includes developing compelling narratives, creating
              impact reports, and connecting them with broader audiences.
            </p>

            <h4>
              Care in Action: Shining a spotlight on the tireless efforts of
              those who work selflessly on the ground, ensuring their dedication
              inspires more support and change.
            </h4>
          </div>
        </div>

        {/* ITEM 3 */}
        <div className="pillar-item">
          <div className="pillar-title">
            <h2>NETWORKING</h2>
          </div>

          <div className="pillar-content">
            <p>
              We connect grassroots NGOs with each other, fostering
              collaborative learning and shared solutions. We also link them
              with larger philanthropic organizations, corporate CSR
              initiatives, academic institutions, and government bodies. This
              builds a robust ecosystem of collective action and greater synergy
              for wider reach and sustainable impact.
            </p>

            <h4>
              Care in Action: Building bridges of partnership and shared
              purpose, creating a stronger, more united movement for positive
              social transformation.
            </h4>
          </div>
        </div>
      </div>
    </section>
    <FocusArea/>
    <ShrihaanGrantHome/>
    <Event/>
    </>
  );
}
