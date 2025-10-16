import React from "react";
import style from "./Footer.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-scroll";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { IoLogoInstagram } from "react-icons/io";
import { BiLogoLinkedin } from "react-icons/bi";
import { BiLogoTwitter } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { MdLocalPhone } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

const footerMenu = ["Home", "Program", "About us", "Campus", "Testimonials"];

const Footer = () => {
  return (
    <footer
      className="text-light pt-5 pb-3 mt-5 commonPadding"
      style={{ background: "linear-gradient(135deg, #0d1117, #1e3c72)" }}
    >
      <div className="container">
        <div className="row gy-4">
          {/* ===== Column 1 ===== */}
          <div className="col-12 col-md-4">
            <img src={logo} style={{ width: "180px" }} className="mb-3" />
            <p className="text-white">
              EduSity empowers learners with modern education, real-world
              projects, and expert mentorship. Learn, grow, and achieve
              excellence with us.
            </p>
            <div className="d-flex gap-3 fs-4">
              <a href="#" className="text-info text-decoration-none">
                <BiLogoFacebookCircle
                  className={style.socialHover}
                  style={{ color: "white" }}
                />
              </a>
              <a href="#" className="text-info text-decoration-none">
                <IoLogoInstagram
                  className={style.socialHover}
                  style={{ color: "white" }}
                />
              </a>
              <a href="#" className="text-info text-decoration-none">
                <BiLogoLinkedin
                  className={style.socialHover}
                  style={{ color: "white" }}
                />
              </a>
              <a href="#" className="text-info text-decoration-none">
                <BiLogoTwitter
                  className={style.socialHover}
                  style={{ color: "white" }}
                />
              </a>
            </div>
          </div>

          {/* ===== Column 2 ===== */}
          <div className=" col-12 col-md-4">
            <h5
              className="fw-bold text-md-center  mb-4"
              style={{ color: "#0d6efd" }}
            >
              Quick Links
            </h5>
            <ul className="list-unstyled mx-md-auto " style={{ width: "24%" }}>
              {footerMenu.map((element, index) => {
                return (
                  <li
                    key={index}
                    className={`text-white  mb-2 ${style.onHover}`}
                  >
                    <Link to={element} offset={-150} duration={1000}>
                      {element}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h5 className="fw-bold mb-4" style={{ color: "#0d6efd" }}>
              Stay Connected
            </h5>

            <ul className="p-0">
              <li className={`${style.connectionHover} my-3`}>
                <a href="mailto:ujjawaldhiman05@gmail.com">
                  <MdEmail className="fs-5" /> &nbsp; ujjawaldhiman05@gmail.com
                </a>
              </li>

              <li className={`${style.connectionHover} my-3`}>
                <a href="tel:9068202527">
                  <MdLocalPhone className="fs-5" />
                  &nbsp; +91 9068202527
                </a>
              </li>

              <li className={`${style.connectionHover}`}>
                <a href="https://www.google.com/maps/place/Shivpuram/@29.8588886,77.859059,17z/data=!3m1!4b1!4m6!3m5!1s0x390eb3005ae2c175:0xf987e9538e1239c6!8m2!3d29.8588887!4d77.8639299!16s%2Fg%2F11v_2h9d3g?entry=ttu&g_ep=EgoyMDI1MTAwNy4wIKXMDSoASAFQAw%3D%3D">
                  <FaLocationDot className="fs-5" />
                  &nbsp; Azad Nagar, Paniyala Road
                  <br />
                  <span className="ps-4">Shivpuram Colony, Roorkee, India</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary mt-5" />

        {/* ===== Bottom Row ===== */}
        <div className="text-center text-white">
          © {new Date().getFullYear()}{" "}
          <span className=" fw-bold" style={{ color: " #0d6efd " }}>
            Edusity
          </span>{" "}
          | Crafted with
        </div>
      </div>
    </footer>
  );
};

export default Footer;
