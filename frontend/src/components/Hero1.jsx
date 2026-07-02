import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
 // We'll keep styles separate for clarity

const images = [
  
  "https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/blogs/March2026/23zSRN23I3GrpzpkV5XQ.webp?w=3840&q=75",
  "https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/blogs/March2026/KeiDBEA8J5mGQXBQXSiT.webp",
  "https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/about-us-banners/January2026/etS2ZXvup1qR6Hx2Je0C.webp?w=3840&q=100",
];

const Hero1 = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero1"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="hero1-content ">
        <h1 className="fade-in">Life changing-Transplants.</h1>
        <h1 className="fade-in">Life-Changing outcomes</h1>
        <p className="fade-in delay-1">
          Trusted expertise in kidney,liver,heart and lungs transplant.
        </p>
        {/* <Link to="/Appointment">
        <button className="fade-in delay-2 ">Book An Appointment</button>
        </Link> */}
      </div>
    </section>
  );
};

export default Hero1;