import React from "react";

const Title = (props) => {
  return (
    <div className="text-center">
      <p
        className="fw-bold m-1 text-uppercase"
        style={{ color: "rgba(0,15,152,1)" }}
      >
        {props.heading}
      </p>
      <h2 className="fw-bold">{props.subHeading}</h2>
    </div>
  );
};

export default Title;
