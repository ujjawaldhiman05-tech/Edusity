import React from "react";
import imageOne from "../../assets/gallery-1.png";
import imageTwo from "../../assets/gallery-2.png";
import imageThree from "../../assets/gallery-3.png";
import imageFour from "../../assets/gallery-4.png";
import Title from "../Title";
import styles from "./gallery.module.css";
import { FaArrowRight } from "react-icons/fa6";

const images = [imageOne, imageTwo, imageThree, imageFour];

const Gallery = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center ">
      <Title heading="Gallery" subHeading="Campus Images" />
      <div
        className="d-flex justify-content-between align-items-center commonPadding"
        style={{ width: "90%", margin: "40px auto" }}
      >
        {images.map((element) => {
          return (
            <div
              key={element}
              className={`${styles.galleryImageWidth} rounded-3`}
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
    </div>
  );
};

export default Gallery;
