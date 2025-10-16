import React from "react";
import style from "./program.module.css";
import ProgramImage1 from "../../assets/program-1.png";
import ProgramImage2 from "../../assets/program-2.png";
import ProgramImage3 from "../../assets/program-3.png";
import ProgramIcon1 from "../../assets/program-icon-1.png";
import ProgramIcon2 from "../../assets/program-icon-2.png";
import ProgramIcon3 from "../../assets/program-icon-3.png";
import Title from "../Title";
import { Element } from "react-scroll";

const programInfo = [
  {
    image: ProgramImage1,
    icon: ProgramIcon1,
    degree: "Graduation Degree",
    id: 1,
  },
  {
    image: ProgramImage2,
    icon: ProgramIcon2,
    degree: "Post Graduation Degree",
    id: 2,
  },
  {
    image: ProgramImage3,
    icon: ProgramIcon3,
    degree: "Master Degree",
    id: 3,
  },
];
const Program = () => {
  return (
    <Element name="Program" className={`commonPadding ${style.mainDivProgram}`}>
      <Title heading=" Our Program" subHeading="What We Offer" />
      <div
        className={`d-flex align-items-center justify-content-between  ${style.subDivProgram} `}
        style={{ margin: "40px auto", width: "90%" }}
      >
        {programInfo.map((element) => {
          return (
            <div
              key={element.id}
              className={`position-relative ${style.Program} overflow-hidden`}
              style={{ flexBasis: "31%" }}
            >
              <img
                src={element.image}
                alt="Program 1"
                className="w-100 rounded-3"
              />
              <div
                className={`${style.hoverEffect} d-flex align-items-center justify-content-center flex-column position-absolute top-0 bottom-0 start-0 end-0 opacity-0 `}
                style={{ background: "rgba(0,15,152,0.5)" }}
              >
                <img src={element.icon} style={{ width: "50px" }} />
                <p className="text-light p-2">{element.degree}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Element>
  );
};
export default Program;
