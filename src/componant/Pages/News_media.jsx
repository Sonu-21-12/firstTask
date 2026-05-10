// NewsHero.jsx

import React from "react";


const NewsHero = () => {
  return (
    <>
    <section className="newsHero">

      {/* OVERLAY */}
      <div className="newsOverlay"></div>

      {/* CONTENT */}
      <div className="newsContent">
        <h1>
          Adhishrihaan Foundation
          <br />
          in the News
        </h1>
      </div>

    </section>

     <section className="newsMediaSection">

      {/* TOP CONTENT */}
      <div className="newsMediaTop">

        <h1>News & Media</h1>

        <p>
          Stay informed about the latest initiatives, impact stories, and
          milestones from Adhishrihaan Foundation and our incredible
          grassroots partners. This section provides a glimpse into our efforts
          to amplify voices, foster change, and build a narrative of compassion
          and progress.
        </p>

      </div>

      {/* COMING SOON */}
      <div className="comingSoonBox">

        <h2>Coming Soon</h2>

        <button>Back to Home</button>

      </div>

    </section>
    </>
  );
};

export default NewsHero;