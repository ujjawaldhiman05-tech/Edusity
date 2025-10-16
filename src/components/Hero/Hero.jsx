import React from "react";
import heroImage from "../../assets/hero.png";
import { FaArrowRight } from "react-icons/fa6";
import { Element } from "react-scroll";
import style from "./Hero.module.css";
const Hero = () => {
  console.log(style);
  return (
    <Element
      name="Home"
      className={`w-100 min-vh-100 p-2 p-md-4  d-flex flex-column align-items-center justify-content-center ${style.heroMainDiv}`}
      style={{
        background: `linear-gradient(rgba(8,0,58,0.6), rgba(8,0,58,0.6)),url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "30% 100%",
      }}
    >
      <div className={`text-center ${style.heroSubDiv}`}>
        <h1 className={`text-light fw-bold px-2  ${style.heroH1}`}>
          We Ensure Better Education For A Better World
        </h1>
        <p className={`text-light px-5 ${style.heroP}`}>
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
