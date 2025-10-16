import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "@fontsource/outfit";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Program from "./components/Program/Program";
import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";
import Testimonial from "./components/Testimonials/Testimonial";

import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Program />
      <About />
      <Gallery />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
