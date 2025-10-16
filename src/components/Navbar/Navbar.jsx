import React from "react";
import style from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import { useEffect, useState } from "react";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { Link, animateScroll as scroll } from "react-scroll";

const menu = ["Home", "Program", "About us", "Campus", "Testimonials"];

const Navbar = () => {
  const [Menu, setMenu] = useState(false);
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
    <>
      <nav
        className={`text-light py-3 position-fixed top-0 left-0 d-flex align-items-center justify-content-between z-3 w-100 commonPadding ${style.initialbgNav}`}
      >
        <img src={logo} className={`${style["w-180"]}`} />
        <div className="d-none d-lg-flex gap-4">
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

        <div className="d-lg-none">
          <button
            onClick={(e) => {
              setMenu(!Menu);
            }}
          >
            {Menu ? (
              <RxCross1 className="fs-3 p-1 " />
            ) : (
              <RxHamburgerMenu className="fs-3 p-1" />
            )}
          </button>
        </div>
        {Menu && (
          <div
            className={`d-flex flex-column position-fixed  bottom-0 start-0 end-0 ${style.NavAnimate}`}
            style={{ top: "60px" }}
          >
            <ul className="d-flex flex-column gap-2 py-3 mt-3">
              {menu.map((element, index) => {
                return (
                  <>
                    <li key={index} className="text-dark fs-6">
                      <Link
                        onClick={() => {
                          setMenu(!Menu);
                        }}
                        to={element}
                        offset={-150}
                        duration={2000}
                        className={`${style.liHover}`}
                      >
                        {element}
                      </Link>
                    </li>
                    <hr className="bg-dark" />
                  </>
                );
              })}
            </ul>

            <Link
              to="Contact"
              className="btn btn-primary mx-auto"
              onClick={(e) => {
                setMenu(!Menu);
              }}
            >
              Contact us
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
