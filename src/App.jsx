import React from "react";
import Navbar from "./components/Navbar/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource/outfit";
import Hero from "./components/Hero/Hero";
import Program from "./components/Program/Program";
// import About from "./components/About/About";
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Program />
      {/* <About /> */}
    </div>
  );
};

export default App;
