import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./componant/Navbar";
import Footer from "./componant/Footer"

import Home from "./componant/Pages/Home";
import About from "./componant/Pages/About"
import Event from "./componant/Pages/Event";
import Get_involved from "./componant/Pages/Get_involved";
import Hero from "./componant/Pages/Home";
import Initiative from "./componant/Pages/Initiative";
import News_media from "./componant/Pages/News_media";
import Our_impact from "./componant/Pages/Our_impact";
import OurFocusAreas from "./componant/Pages/OurFocusAreas";
import ShrihaanGrantHome from "./componant/Pages/ShrihaanGrantHome";
import The_shrihaan_Sahyog_grant from "./componant/Pages/The_shrihaan_Sahyog_grant";

function App() {
  return (
    <BrowserRouter>
    

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/events" element={<Event />} />

        <Route path="/get-involved" element={<Get_involved />} />

        <Route path="/hero" element={<Hero />} />

        <Route path="/initiative" element={<Initiative />} />

        <Route path="/news-media" element={<News_media />} />

        <Route path="/our-impact" element={<Our_impact />} />

        <Route path="/focus-areas" element={<OurFocusAreas />} />

        <Route
          path="/shrihaan-grant-home"
          element={<ShrihaanGrantHome />}
        />

        <Route
          path="/the-shrihaan-sahyog-grant"
          element={<The_shrihaan_Sahyog_grant />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;