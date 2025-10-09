import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar/Navbar";

import "@fontsource/outfit";
import Hero from "./components/Hero/Hero";
import Program from "./components/Program/Program";
import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";
import Testimonial from "./components/Testimonials/Testimonial";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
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
