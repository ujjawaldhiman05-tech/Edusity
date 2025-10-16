import React from "react";
import "./contact.css";
import Title from "../Title";
import msg from "../../assets/mail-icon.png";
import mailIcon from "../../assets/msg-icon.png";
import location from "../../assets/location-icon.png";
import phone from "../../assets/phone-icon.png";
import { FaArrowRight } from "react-icons/fa6";
import { Element } from "react-scroll";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "5ed88428-916f-4f0e-846d-ead0189c5b11");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <Element
      name="Contact"
      className="d-flex flex-column align-items-center justify-content-center commonPadding contactMainDiv "
    >
      <Title heading="Contact us" subHeading="Get In Touch" />
      <div className="container-fluid contactContainer my-3 my-md-5  ">
        <div className="row">
          <div className="col-12 col-md-6 mb-4 mb-md-5 p-0">
            <h3 className="fw-bold">
              Send us a message &nbsp;
              <img
                src={mailIcon}
                style={{ width: "40px", marginBottom: "9px" }}
              />
            </h3>
            <p className="p-end-2">
              Feel free to reach out through contact form or find our contact
              information below. Your feedback, questions, and suggestions are
              important to us as we strive to provide exceptional service to our
              university community.
            </p>
            <div className="d-flex align-items-center gap-2 my-3">
              <img src={msg} style={{ width: "20px" }} />
              <p className="m-0"> ujjawaldhiman05@gmail.com</p>
            </div>
            <div className="d-flex align-items-center gap-2 my-3">
              <img src={phone} style={{ width: "20px" }} />
              <p className="m-0">+91 000000000</p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <img src={location} style={{ width: "20px" }} />
              <p className="m-0">
                77 Massachusetts Ave, Cambridge <br /> MA 02139, United States
              </p>
            </div>
          </div>
          <div className="col-12 col-md-6 p-0  ">
            <form onSubmit={onSubmit} className="d-flex flex-column gap-1">
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                placeholder="Enter your name "
                className="py-2 px-2 mb-2 rounded-1 border-0 inputBg"
                required
              />
              <label htmlFor="phone">Phone Number</label>

              <input
                type="phone"
                id="phone"
                placeholder="Enter your mobile number"
                className="py-2 px-2 mb-2 rounded-1 border-0 inputBg"
                required
              />
              <label htmlFor="message">Write your message here</label>
              <textarea
                id="message"
                placeholder="Enter your message"
                className="p-2 mb-3 rounded-1 border-0 inputBg"
                rows={4}
                required
              ></textarea>
              <button className="btn btn-primary align-self-start ">
                Submit Now &nbsp; <FaArrowRight />
              </button>
              <span>{result}</span>
            </form>
          </div>
        </div>
      </div>
    </Element>
  );
};

export default Contact;
