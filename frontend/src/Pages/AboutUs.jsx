// // import React from "react";
// // import Hero from "../components/Hero";
// // import Biography from "../components/Biography";
// // import Certification from "../components/Certification";
// // import MotionSection from "../components/MotionSection";
// // const AboutUs = () => {
// //   return (
// //     <>
// //       <Hero
// //         title={"Learn More About Us | ZeeCare Medical Institute"}
// //         imageUrl={"/about.png"}
// //       />
// //       <MotionSection/>
// //       <Biography imageUrl={"/whoweare.png"} />
// //       <Certification/>

// //     </>
// //   );
// // };

// // export default AboutUs;

// import React from "react";
// import "./About.css";

// const AboutUs = () => {
//   return (
//     <div className="sections-page">
//       {/* Hero Section */}
//       <section className="hero-banner">
//         <div className="hero-content">
//           <h1 className="hero-title">Welcome to Our Hospital</h1>
//           <p className="hero-subtitle">
//             Compassionate care, advanced technology, trusted expertise.
//           </p>
//           <button className="hero-btn">Learn More</button>
//         </div>
//       </section>

//       {/* Cards Section */}
//       <section className="cards">
//         <h2>Our Services</h2>
//         <div className="card-container">
//           <div className="card">
//             <h3>Emergency Care</h3>
//             <p>24/7 emergency services with expert staff.</p>
//           </div>
//           <div className="card">
//             <h3>Diagnostics</h3>
//             <p>Modern diagnostic tools for accurate results.</p>
//           </div>
//           <div className="card">
//             <h3>Surgery</h3>
//             <p>Advanced surgical units ensuring patient safety.</p>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="testimonials">
//         <h2>What Our Patients Say</h2>
//         <div className="testimonial-container">
//           <div className="testimonial-card">
//             <p>
//               “The doctors and nurses were incredibly supportive and made me
//               feel safe throughout my treatment.”
//             </p>
//             <h4>- Sarah K.</h4>
//           </div>
//           <div className="testimonial-card">
//             <p>
//               “State-of-the-art facilities and compassionate care. Highly
//               recommend this hospital.”
//             </p>
//             <h4>- John D.</h4>
//           </div>
//           <div className="testimonial-card">
//             <p>
//               “From admission to discharge, the staff ensured everything was
//               smooth and stress-free.”
//             </p>
//             <h4>- Priya M.</h4>
//           </div>
//         </div>
//       </section>

//       {/* Call to Action */}
//       <section className="cta">
//         <h2>Book Your Appointment Today</h2>
//         <button className="cta-btn">Get Started</button>
//       </section>
//     </div>
//   );
// };

// export default AboutUs;

// -----------------------------------------------------------------------

import "./About.css";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <div className="sections-page">
      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">ALL HEALTH. NO EXCUSES.</h1>
          <p className="hero-subtitle">
           You want to stay healthy. We are here to help.
          </p>
          {/* <button className="hero-btn">Learn More</button> */}
        </div>
      </section>

      {/* Cards Section */}
      <section className="cardss cta">
        <h2>Your Health. Our Priority.</h2>
        <div className="cardd-container">
          <div className="cardp">
            <img
              src="https://media.istockphoto.com/id/2157005949/photo/ems-team-wheeling-patient-on-stretcher-into-the-hospital-during-an-emergency.webp?a=1&b=1&s=612x612&w=0&k=20&c=fYAnthAUrmlZjkXtHNKhe9O7jkKmEZOhfaKMMvyxD20="
              alt="Emergency Care"
             
            />
            <h3>Emergency Care</h3>
            <p>24/7 emergency services with expert staff.</p>
          </div>
          <div className="cards">
            <img
              src="https://media.istockphoto.com/id/2217159786/photo/doctor-checking-the-blood-pressure-on-a-woman-in-a-consultation.webp?a=1&b=1&s=612x612&w=0&k=20&c=d41xL4THIraf7AAjb466oRuavfKzEkRw_XbsStYwFxc="
              alt="Diagnostics"
            />
            <h3>Diagnostics</h3>
            <p>Modern diagnostic tools for accurate results.</p>
          </div>
          <div className="cards">
            <img src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VyZ2VyeXxlbnwwfHwwfHx8MA%3D%3D" alt="Surgery" />
            <h3>Surgery</h3>
            <p>Advanced surgical units ensuring patient safety.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonialsss">
        <h2>What Our Patients Say</h2>
        <div className="testimonialss-container">
          <div className="testimonialss-card">
            <img src="https://picsum.photos/id/1005/100/100" alt="Sarah" />
            <p>
              “The doctors and nurses were incredibly supportive and made me
              feel safe throughout my treatment.”
            </p>
            <h4>- Sarah K.</h4>
          </div>
          <div className="testimonialss-card">
            <img src="https://picsum.photos/id/1012/100/100" alt="John" />
            <p>
              “State-of-the-art facilities and compassionate care. Highly
              recommend this hospital.”
            </p>
            <h4>- John D.</h4>
          </div>
          <div className="testimonialss-card">
            <img src="https://picsum.photos/id/1018/100/100" alt="Priya" />
            <p>
              “From admission to discharge, the staff ensured everything was
              smooth and stress-free.”
            </p>
            <h4>- Priya M.</h4>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Book Your Appointment Today</h2>
         <Link to="/Appointment">
        <button className="cta-btn">Get Started</button>
        </Link>
      </section>
    </div>
  );
};

export default AboutUs;
