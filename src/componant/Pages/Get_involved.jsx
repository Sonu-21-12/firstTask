// GetInvolvedHero.jsx

import React from "react";


const GetInvolvedHero = () => {
  return (
    <>
    <section className="getInvolvedHero">

      {/* OVERLAY */}
      <div className="getInvolvedOverlay"></div>

      {/* CONTENT */}
      <div className="getInvolvedContent">
        <h1>Get Involved</h1>
      </div>

    </section>

    <section className="compassionSection">

      <div className="compassionContainer">

        <h1>
          Your Compassion, Our Collective Strength:
          Join the Journey of Seva!
        </h1>

        <p className="mainText">
          Every act of kindness, every contribution, and every hour of
          dedication fuels the vital work of grassroots changemakers across
          Punjab. Adhishrihaan Foundation offers multiple pathways for you to
          become a cherished part of our mission and directly contribute to
          sustainable social impact. Your involvement helps us nurture
          initiatives with unparalleled care.
        </p>

        <h3>
          Donate: <span>Fuelling Transformation</span>
        </h3>

        <p className="donateText">
          Your financial support directly empowers our partner NGOs to continue
          their critical work on the ground. Every rupee you contribute helps
          us provide vital resources, expand programs, and reach more lives in
          need, ensuring our ‘Shrihaan Sahyog’ Grant can continue its crucial
          mission.
        </p>

        <p className="careText">
          <strong>Care in Action:</strong> Your generosity is the lifeline that
          sustains ground-level efforts, ensuring help reaches where it’s
          needed most.
        </p>

      </div>

    </section>

    <section class="donation">

  <h1>How Your Donation Helps</h1>

  <div class="cards">

    <div class="card">
      <div class="icon">❤️</div>
      <h2>Heatlh</h2>
      <p>
        Provides crucial funding for health camps and medical supplies.
      </p>
    </div>

    <div class="card">
      <div class="icon">📚</div>
      <h2>Education</h2>
      <p>
        Supports educational resources and after-school programs.
      </p>
    </div>

    <div class="card">
      <div class="icon">👩‍👧</div>
      <h2>Women and Child Welfare</h2>
      <p>
        Enables vocational training for women and youth.
      </p>
    </div>

    <div class="card">
      <div class="icon">🐾</div>
      <h2>Animal Welfare</h2>
      <p>
        Contributes to animal rescue and care.
      </p>
    </div>

    <div class="card">
      <div class="icon">🧓</div>
      <h2>Elderly Care</h2>
      <p>
        Supports dignity and care for the elderly.
      </p>
    </div>

  </div>

  <div class="buttons">
    <button>Donate Now</button>
    <button>Become a Monthly Donor</button>
  </div>

</section>
    </>
  );
};

export default GetInvolvedHero;