import React from "react";
import "./Trans.css";

const Car = ({ title, description, image }) => {
  return (
    <div className="car">
      <img src={image} alt={title} className="car-image" />
      <div className="car-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Car;
