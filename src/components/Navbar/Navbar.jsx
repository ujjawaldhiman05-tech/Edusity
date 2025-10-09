import React from "react";
import style from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import { useEffect } from "react";
import {
  Link,
  Button,
  Element,
  Events,
  animateScroll as scroll,
  scrollSpy,
  scroller,
} from "react-scroll";

const menu = ["Home", "Program", "About us", "Campus", "Testimonials"];
const Navbar = () => {
  useEffect(() => {
    const a = document.querySelector("nav");
    const b = document.querySelectorAll("nav > div ul li a");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        a.classList.add(style.afterScroll);
        b.forEach((element) => {
          element.classList.add(style.afterScrollLiHover);
        });
      } else {
        a.classList.remove(style.afterScroll);
        b.forEach((element) => {
          element.classList.remove(style.afterScrollLiHover);
        });
      }
    });
  });

  return (
    <nav
      className={`text-light py-3 position-fixed top-0 left-0 d-flex align-items-center justify-content-between z-3 w-100 commonPadding ${style.initialbgNav}`}
    >
      <img src={logo} className={`${style["w-180"]}`} />
      <div className="d-flex gap-4">
        <ul className="d-flex gap-4 align-items-center m-0">
          {menu.map((element, index) => {
            return (
              <li key={index}>
                <Link
                  to={element}
                  offset={-150}
                  duration={2000}
                  className={style.liHover}
                >
                  {element}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          to="Contact"
          offset={-140}
          duration={500}
          className="btn btn-light"
        >
          Contact us
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
