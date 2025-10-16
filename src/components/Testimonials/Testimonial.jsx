import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { FaChevronLeft } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import testiOne from "../../assets/user-1.png";
import testiTwo from "../../assets/user-2.png";
import testiThree from "../../assets/user-3.png";
import testiFour from "../../assets/user-4.png";
import Title from "../Title";
import { useEffect } from "react";
import { Element } from "react-scroll";
import style from "./testimonial.module.css";

const testimonials = [
  {
    name: "Riya Sharma",
    position: "UI/UX Designer",
    image: testiOne,
    text: `Edusity helped me improve my technical skills and confidence. The classes were interactive, the mentors were supportive, and the placement assistance was excellent. I got selected in my dream company through Edusity!`,
  },
  {
    name: "Arjun Mehta",
    position: "Frontend Developer",
    image: testiTwo,
    text: `The live sessions and real-world case studies at Edusity helped me understand marketing concepts deeply. The mentors guided me at every step, which gave me an edge during internships and placements.`,
  },
  {
    name: "Sneha Kapoor",
    position: "Marketing Head",
    image: testiThree,
    text: `Edusity’s study pattern and regular doubt-solving sessions made me strong in both academics and practical learning. The faculty support and feedback system were truly motivating throughout my journey.`,
  },
  {
    name: "Rahul Verma",
    position: "Product Manager",
    image: testiFour,
    text: `Edusity’s project-based learning model gave me real-world experience. By the end of the course, I had completed multiple projects and built a strong portfolio for my resume. It was a truly valuable learning journey.`,
  },
];

const TestimonialsSwiper = () => {
  useEffect(() => {
    const swiperEl = document.querySelector(".swiper");

    swiperEl.addEventListener("mouseenter", () => {
      swiperEl.swiper.autoplay.stop();
    });
    swiperEl.addEventListener("mouseleave", () => {
      swiperEl.swiper.autoplay.start();
    });
  });
  return (
    <Element
      name="Testimonials"
      className={`d-flex flex-column align-items-center justify-content-center position-relative commonPadding ${style.testimonialMainDiv}`}
    >
      <div className={`py-0 py-md-5 ${style.testimonialSubDiv}`}>
        <Title heading="Testimonials" subHeading="What Our Student Say" />

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={2} // Desktop: 2 visible
          slidesPerGroup={1} // Slide 1 testimonial
          speed={800}
          navigation={{
            prevEl: ".swiper-button-prev-custom ",
            nextEl: ".swiper-button-next-custom",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 }, // Mobile
            768: { slidesPerView: 2 }, // Tablet/Desktop
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="card shadow-sm border-0 rounded-4 p-3 p-md-4   mx-2 ">
                <div className="d-flex gap-3 ">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="rounded-circle  mb-3  "
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      border: "3px solid #0d6efd",
                    }}
                  />
                  <div>
                    <h5 className="fw-bold mt-3 text-primary my-0">{t.name}</h5>
                    <span
                      className="text-secondary"
                      style={{ fontSize: "13px" }}
                    >
                      {t.position}
                    </span>
                  </div>
                </div>
                <p className="text-muted fst-italic">"{t.text}"</p>
              </div>
            </SwiperSlide>
          ))}

          {/* Custom Prev/Next Buttons */}
          <div
            className={`swiper-button-prev-custom btn border-0 position-absolute  translate-middle-y ${style.ArrowTestimonial}`}
            style={{
              zIndex: 2,
              left: "8%",
              top: "62%",
              backgroundColor: "#0d6efd",
            }}
          >
            <FaChevronLeft style={{ color: "white" }} />
          </div>
          <div
            className={`swiper-button-next-custom btn border-0  position-absolute   translate-middle-y ${style.ArrowTestimonial}`}
            style={{
              zIndex: 2,
              right: "8%",
              top: "62%",
              backgroundColor: "#0d6efd",
            }}
          >
            <FaChevronRight style={{ color: "white" }} />
          </div>
          <style>{`
          .swiper{
          position:static;
          padding: 50px 0px;
          width : 100%;
          transition : all 0.5s}
          
          .swiper-pagination{
          z-index:2 !important}
      

  `}</style>
        </Swiper>
      </div>
    </Element>
  );
};

export default TestimonialsSwiper;
