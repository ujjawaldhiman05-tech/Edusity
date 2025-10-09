import React from "react";
import heroImage from "../../assets/hero.png";
import { FaArrowRight } from "react-icons/fa6";
import { Element } from "react-scroll";
const Hero = () => {
  return (
    <Element
      name="Home"
      className="w-100 min-vh-100 p-4 d-flex flex-column align-items-center justify-content-center"
      style={{
        background: `linear-gradient(rgba(8,0,58,0.6), rgba(8,0,58,0.6)),url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center mw-75 " style={{ maxWidth: "800px" }}>
        <h1 className="text-light fw-bold px-2" style={{ fontSize: "56px" }}>
          We Ensure Better Education For A Better World
        </h1>
        <p className="text-light px-5">
          our cutting-edge curriculum is designed to empower with the knowledge,
          skills, and experience needed to excel in the dynamic world of
          education.
        </p>
        <button className="btn btn-light">
          Explore More &nbsp; <FaArrowRight />
        </button>
      </div>
    </Element>
  );
};

export default Hero;
