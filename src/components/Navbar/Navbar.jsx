import React from "react";
import style from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import { useEffect } from "react";

const Navbar = () => {
  useEffect(() => {
    const a = document.querySelector("nav");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        a.classList.add(style.afterScroll);
      } else {
        a.classList.remove(style.afterScroll);
      }
    });
  });
  console.log(style);
  return (
    <nav
      className={`text-light py-4 position-fixed top-0 left-0 d-flex align-items-center justify-content-between z-3 w-100 commonPadding ${style.initialbgNav}`}
    >
      <img src={logo} className={`${style["w-180"]}`} />
      <ul className="d-flex gap-4 align-items-center m-0">
        <li className={style.liHover}>Home</li>
        <li className={style.liHover}>Program</li>
        <li className={style.liHover}>About us</li>
        <li className={style.liHover}>Campus</li>
        <li className={style.liHover}>Testimonials</li>
        <li>
          <button className="btn btn-primary">Contact us</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
