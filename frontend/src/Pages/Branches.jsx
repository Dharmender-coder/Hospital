import React from "react";
import "./Branches.css";

const services = [
  {
    id: 1,
    title: "Ambulance Service",
    description: "Quick response ambulance available 24/7 for emergencies.",
    image: "https://images.unsplash.com/photo-1612574935301-af13ccce9258?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW1lcmdlbmN5JTIwc2VydmljZXN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    title: "Emergency Room",
    description: "Fully equipped ER with doctors on duty round the clock.",
    image: "https://plus.unsplash.com/premium_photo-1664304339622-ccb9031b7373?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZW1lcmdlbmN5JTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 3,
    title: "Critical Care",
    description: "Advanced ICU facilities for the life-saving interventions.",
    image: "https://media.istockphoto.com/id/91156547/photo/nurse-tending-patient-in-intensive-care.webp?a=1&b=1&s=612x612&w=0&k=20&c=5IqzUW5xhauDzWlu9EMxDYXN37hFUSuNyj5KFbJXXHI=",
  },
];

const Branches = () => {
  return (
    <div className="emergency-page">
      {/* Hero Section */}
      <header className="hero2">
        {/* <h1>24/7 Emergency Services</h1> */}
        {/* <p>We are here for you anytime, day or night.</p> */}
      </header>

      {/* Services Cards */}
      <section className="cardd-container">
        {services.map((service) => (
          <div key={service.id} className="cardd">
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <button className="contactd-btn">Call Now</button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Branches;
