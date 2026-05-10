const About = () => {
  return (
    <>
    <div className="about">
<h1>
  Our Inspiration & Ethos:
  <span>Rooted in Love, Rising Through Service</span>
</h1>      <img
        src="https://adhishrihaan.org/wp-content/uploads/2025/09/Adhishrihaan-Website-6.webp"
        alt=""
      />
    </div>
    <section className="about-section">
      <h1>About Adhishrihaan</h1>

      <p>
        Adhishrihaan Foundation is a philanthropic organization deeply
        committed to fostering profound and sustainable social change.
        We are inspired by the ancient Indian principle of ‘Seva
        Parmam Dharm’ (Service is the highest duty), embodying
        selfless service in every endeavour. Carrying forward a legacy
        of ‘Seva’ in Adhishrihaan’s cherished memory, our foundational
        ethos –
        <span>
          {" "}
          “Rooted in Love, Rising through Service”
        </span>{" "}
        – underscores our unwavering commitment to compassionate
        action and tangible, positive transformation.
      </p>

      <p>
        We are driven by “A Legacy of Compassion and Change,”
        striving to create lasting positive transformation within
        communities. Every initiative undertaken by the Foundation is
        imbued with the spirit of “Empowering Communities, Honouring
        Heritage,” ensuring our efforts not only uplift but also
        respectfully integrate with India’s rich cultural and spiritual
        fabric. Transparency, trust, collaboration, and inclusivity
        form the bedrock of our operations, fostering genuine
        partnerships built on mutual respect and shared goals.
      </p>
    </section>

    <section className="purpose-section">
      <h1>
        Our Purpose: The Backbone for Frontline Changemakers
      </h1>

      <p>
        In a landscape where genuine, on-the-ground impact often lacks
        scalable resources and visibility, Adhishrihaan Foundation
        steps in to bridge this critical gap. Our core purpose is to
        be the crucial backbone for smaller, purpose-driven
        Non-Governmental Organizations (NGOs) operating directly
        within communities, primarily across Punjab, India, and
        ultimately, across the nation.
      </p>

      <p>
        We firmly believe that strengthening those who empower others
        — the silent warriors making a real difference — is the most
        effective pathway to collective upliftment and a more
        compassionate society. We are the enablers behind the
        frontline changemakers, ensuring their dedicated efforts can
        flourish and reach more lives with profound care at every
        step.
      </p>

      <div className="purpose-cards">
        {/* Vision */}

        <div className="purpose-card">
          <h2>Our Vision</h2>

          <p>
            To be the unwavering backbone support system for smaller
            grassroots NGOs across the state of Punjab and beyond,
            fostering a vibrant ecosystem of empowered changemakers
            that collectively drive profound, sustainable social
            impact for generations to come.
          </p>
        </div>

        {/* Mission */}

        <div className="purpose-card">
          <h2>Our Mission</h2>

          <p>
            To nurture and uplift grassroots changemakers in Punjab by
            offering them strength, support, and visibility,
            diligently carrying forward a legacy of 'Seva' in
            Adhishrihaan’s name, ensuring no genuine effort is left
            unheard or unsupported.
          </p>
        </div>
      </div>
    </section>
    </>
  );
};

export default About;