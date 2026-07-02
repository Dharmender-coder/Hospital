// import React from "react";
// import { motion } from "framer-motion";
// import "./Test.css";

// const testimonials = [
//   {
//     name: "Amit Sharma",
//     role: "Product Manager",
//     feedback: "Simplify Health Care. Save Time. Save Money.",
//     image: "https://via.placeholder.com/80" // Replace with real image URL
//   },
//   {
//     name: "Priya Singh",
//     role: "Designer",
//     feedback: "10+ Clinics and 3 Hospitals across Bengaluru.",
//     image: "https://via.placeholder.com/80"
//   },
//   {
//     name: "Rahul Verma",
//     role: "Developer",
//     feedback: "Access to an exhaustive network of highly qualified and experienced doctors",
//     image: "https://via.placeholder.com/80"
//   },
// ];

// export default function Test() {
//   return (
//     <div className="testimonial-container">
//       <h2 className="title">What Our Users Say </h2>
//       <div className="testimonial-grid">
//         {testimonials.map((t, index) => (
//           <motion.div
//             key={index}
//             className="testimonial-card"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: index * 0.2 }}
//             whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
//           >
//             <img src={t.image} alt={t.name} className="testimonial-img" />
//             <p className="feedback">"{t.feedback}"</p>
//             <h4 className="name">{t.name}</h4>
//             <span className="role">{t.role}</span>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React from "react";
import { motion } from "framer-motion";
import "./Test.css";

const cards = [
  {
    title: "Become a one health",
    description: "Simplify Health Care. Save Time. Save Money.",
    image: "https://th.bing.com/th/id/OIP.KUvYCYlxB7f7LlzriK1oYAHaLH?w=125&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "Find one Health Clinic",
    description: "10+ Clinics and 3 Hospitals across Bengaluru",
    image: "https://th.bing.com/th/id/OIP.LwdzwKpRqwbJlaNmwlo1zgHaJQ?w=128&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "Find specialist doctor",
    description: "Access to an exhaustive network of highly qualified and experienced doctors",
    image: "https://th.bing.com/th/id/OIP.1rh365_IPgyONpA5hcBoQAHaHa?w=192&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    title: "Trusted doctors",
    description: "Compassionate care from our trusted General Physicians and Specialists",
    image: "https://images.unsplash.com/photo-1769029259587-6821e9648570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2FuY2VyJTIwY2FyZXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    title: "Explore all our Services",
    description: "Experience excellence of good health",
    image: "https://th.bing.com/th/id/OIP.FzvJsP8BdetCIe33nltZiAHaDn?w=308&h=170&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  }
];

export default function Test() {
  return (
   <div className="cardss ">
       <h2 >Our Services</h2>
     
    <div className="cards-row">
    
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="cardd1"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
        >
          <img src={card.image} alt={card.title} className="card-img" />
          <div className="card-content">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
    </div>
  );
}
