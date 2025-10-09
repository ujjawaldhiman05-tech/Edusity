// Footer.jsx
import React from "react";
import style from "./Footer.module.css";
import logo from "../../assets/logo.png";
import msg from "../../assets/mail-icon.png";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { IoLogoInstagram } from "react-icons/io";
import { BiLogoLinkedin } from "react-icons/bi";
import { BiLogoTwitter } from "react-icons/bi";

import location from "../../assets/location-icon.png";
import phone from "../../assets/phone-icon.png";

const Footer = () => {
  console.log(style);
  return (
    <footer
      className="text-light pt-5 pb-3 mt-5 commonPadding"
      style={{ background: "linear-gradient(135deg, #0d1117, #1e3c72)" }}
    >
      <div className="container">
        <div className="row gy-4">
          {/* ===== Column 1 ===== */}
          <div className="col-md-4">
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
          <div className="col-md-4">
            <h5
              className="fw-bold text-center mb-4"
              style={{ color: "#0d6efd" }}
            >
              Quick Links
            </h5>
            <ul className="list-unstyled mx-auto" style={{ width: "24%" }}>
              <li>
                <a
                  href="#home"
                  className={`text-white text-decoration-none d-block mb-3 ${style.onHover}`}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className={`text-white text-decoration-none d-block mb-3 ${style.onHover}`}
                >
                  Program
                </a>
              </li>
              <li>
                <a
                  href="#courses"
                  className={`text-white text-decoration-none d-block mb-3 ${style.onHover}`}
                >
                  About us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={`text-white text-decoration-none d-block mb-3 ${style.onHover}`}
                >
                  Campus
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={`text-white text-decoration-none d-block mb-3 ${style.onHover}`}
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* ===== Column 3 ===== */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3" style={{ color: "#0d6efd" }}>
              Stay Connected
            </h5>

            <div>
              <div className="d-flex align-items-center gap-2 my-3">
                <img src={msg} style={{ width: "18px" }} />
                <p className="m-0"> ujjawaldhiman05@gmail.com</p>
              </div>
              <div className="d-flex align-items-center gap-2 my-3">
                <img src={phone} style={{ width: "18px" }} />
                <p className="m-0">+91 000000000</p>
              </div>
              <div className="d-flex align-items-center gap-2">
                <img src={location} style={{ width: "18px" }} />
                <p className="m-0">
                  77 Massachusetts Ave, Cambridge <br /> MA 02139, United States
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-secondary mt-5" />

        {/* ===== Bottom Row ===== */}
        <div className="text-center text-white">
          © {new Date().getFullYear()} <span className=" fw-bold">EduSity</span>{" "}
          | Crafted with
        </div>
      </div>
    </footer>
  );
};

export default Footer;
