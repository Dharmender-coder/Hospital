import React from "react";
// import "./Testimonial.css";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Frontend Developer",
    message: "This team delivered the project perfectly.",
    image: "https://i.pravatar.cc/100?img=1"
  },
  {
    name: "Priya Singh",
    role: "UI Designer",
    message: "Amazing collaboration and great communication.",
    image: "https://i.pravatar.cc/100?img=2"
  }
];

function Cardtest() {
  return (
    <div className="card-testimonials">
      {testimonials.map((t, index) => (
        <div className="cardtest" key={index}>
          <img src={t.image} alt={t.name} />
          <p>"{t.message}"</p>
          <h4>{t.name}</h4>
          <span>{t.role}</span>
        </div>
      ))}
    </div>
  );
}

export default Cardtest;