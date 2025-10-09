import React from "react";
import aboutImage from "../../assets/about.png";
import aboutPlay from "../../assets/play-icon.png";
import { Element } from "react-scroll";

const About = () => {
  return (
    <Element
      name="About us"
      classsname="container"
      style={{ margin: "100px auto", paddingInline: "40px" }}
    >
      <div className="row align-items-center justify-content-center commonPadding  w-100 gap-2">
        <div className="col-5 position-relative">
          <img src={aboutImage} className="w-100 rounded-3" />
          <img
            src={aboutPlay}
            className="position-absolute top-50 start-50 translate-middle"
            style={{ width: "60px" }}
          />
        </div>
        <div className="col-6">
          <p
            className="fw-bold text-uppercase"
            style={{ color: "rgba(0,15,152,1)" }}
          >
            About University
          </p>
          <h2 className="fw-bold">
            Nurturing Tomorrow's <br />
            Leaders Today
          </h2>
          <p>
            Embark on a transformative educational journey with our university's
            comprehensive education programs. Our cutting-edge skills, and
            experiences needed to excel in the dynamic field of education.
          </p>

          <p>
            With a focus on innovation, hands-on learning, and personalized
            mentorship, our programs prepare students with the knowledge,
            skills, and experiences needed to excel in the dynamic field of
            education.
          </p>

          <p>
            Whether you aspire to become a teacher, administrator, counselor, or
            educational leader, our diverse range of programs offers the perfect
            pathway to achieve your goals and unlock your full potential in
            shaping the future of education.
          </p>
        </div>
      </div>
    </Element>
  );
};

export default About;
