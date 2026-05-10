// OurImpact.jsx

import React from "react";


const OurImpact = () => {
  return (
    <>
    <section className="ourImpactSection">

      {/* HERO SECTION */}
      <div className="ourImpactHero">

        <div className="ourImpactOverlay"></div>

        <div className="ourImpactContent">
          <h1>
            Witness the Change
            <br />
            Real Stories, Real Impact
          </h1>
        </div>

      </div>

      {/* TEXT SECTION */}
      <div className="ourImpactText">

        <h2>Our Impact</h2>

        <p>
          At Adhishrihaan Foundation, our work is defined by the profound
          transformations we enable through our dedicated grassroots partners.
          We believe in the power of every story, every life touched, and every
          community uplifted. Here, you can witness the tangible outcomes of
          our efforts.
        </p>

      </div>

    </section>

    <section className="impactCards">

      <h1>Explore Our Impact Through</h1>

      <div className="impactContainer">

        <div className="impactCard">
          <h2>Beneficiary Stories</h2>

          <p>
            Hear directly from individuals whose lives have been transformed
          </p>

          <a href="/">Read More</a>
        </div>

        <div className="impactCard">
          <h2>Project Spotlight</h2>

          <p>
            Deep dives into specific initiatives our partner NGOs are
            undertaking
          </p>

          <a href="/">Read More</a>
        </div>

        <div className="impactCard">
          <h2>Impact Reports</h2>

          <p>
            Transparent summaries of our collective achievements and outcomes.
          </p>

          <a href="/">Read More</a>
        </div>

        <div className="impactCard">
          <h2>Photo & Video Galleries</h2>

          <p>
            Visual journeys showcasing the dedication of our partners.
          </p>

          <a href="/">Read More</a>
        </div>

      </div>

    </section>
    </>

  );
};

export default OurImpact;