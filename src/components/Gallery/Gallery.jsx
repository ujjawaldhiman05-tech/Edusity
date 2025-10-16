import React from "react";
import imageOne from "../../assets/gallery-1.png";
import imageTwo from "../../assets/gallery-2.png";
import imageThree from "../../assets/gallery-3.png";
import imageFour from "../../assets/gallery-4.png";
import Title from "../Title";
import style from "./gallery.module.css";
import { FaArrowRight } from "react-icons/fa6";
import { Element } from "react-scroll";

const images = [imageOne, imageTwo, imageThree, imageFour];

const Gallery = () => {
  return (
    <Element
      name="Campus"
      className={`d-flex flex-column justify-content-center align-items-center commonPadding ${style.galleryMainDiv}`}
    >
      <Title heading="Gallery" subHeading="Campus Images" />
      <div
        className={`d-flex justify-content-between align-items-center  ${style.galleryImagesMainDiv}`}
        style={{ width: "90%", margin: "40px auto" }}
      >
        {images.map((element) => {
          return (
            <div
              key={element}
              className={`${style.galleryImageDivWidth} rounded-3`}
            >
              <img
                src={element}
                alt="campus-image"
                className="w-100 rounded-3"
              />
            </div>
          );
        })}
      </div>
      <button className="btn btn-primary">
        Explore More &nbsp; <FaArrowRight />
      </button>
    </Element>
  );
};

export default Gallery;
