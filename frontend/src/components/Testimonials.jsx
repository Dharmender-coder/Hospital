// import React from 'react'
// import { testimonialStyles } from '../assets/DummyStyles'

// const Testimonials = () => {
  
//     const scrollRefLeft = useRef(null);
//   const scrollRefRight = useRef(null);
//   const [isPaused, setIsPaused] = useState(false);
  
//   const testimonials = [
//     {
//       id: 1,
//       name: "Dr. Sarah Johnson",
//       role: "Cardiologist",
//       rating: 5,
//       text: "The appointment booking system is incredibly efficient. It saves me valuable time and helps me focus on patient care.",
//       image:
//         "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
//       type: "doctor",
//     },
//     {
//       id: 2,
//       name: "Michael Chen",
//       role: "Patient",
//       rating: 5,
//       text: "Scheduling appointments has never been easier. The interface is intuitive and reminders are very helpful!",
//       image:
//         "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
//       type: "patient",
//     },
//     {
//       id: 3,
//       name: "Dr. Robert Martinez",
//       role: "Pediatrician",
//       rating: 4,
//       text: "This platform has streamlined our clinic operations significantly. Patient management is much more organized.",
//       image:
//         "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
//       type: "doctor",
//     },
//     {
//       id: 4,
//       name: "Emily Williams",
//       role: "Patient",
//       rating: 5,
//       text: "Booking appointments online 24/7 is a game-changer. The confirmation system gives me peace of mind.",
//       image:
//         "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
//       type: "patient",
//     },
//     {
//       id: 5,
//       name: "Dr. Amanda Lee",
//       role: "Dermatologist",
//       rating: 5,
//       text: "Excellent platform for managing appointments. Automated reminders reduce no-shows dramatically.",
//       image:
//         "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
//       type: "doctor",
//     },
//     {
//       id: 6,
//       name: "David Thompson",
//       role: "Patient",
//       rating: 5,
//       text: "The wait time has reduced significantly since using this platform. Very convenient and user-friendly!",
//       image:
//         "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
//       type: "patient",
//     },
//   ];

//   const leftTestimonials = testimonials.filter((t) => t.type === "doctor");
//   const rightTestimonials = testimonials.filter((t) => t.type === "patient");

//   useEffect(() => {
//     const scrollLeft = scrollRefLeft.current;
//     const scrollRight = scrollRefRight.current;
//     if (!scrollLeft || !scrollRight) return;

//     let scrollSpeed = 0.5; // preserved animation speed
//     let rafId;

//     const smoothScroll = () => {
//       if (!isPaused) {
//         scrollLeft.scrollTop += scrollSpeed;
//         scrollRight.scrollTop -= scrollSpeed;

//         // seamless infinite loop
//         if (scrollLeft.scrollTop >= scrollLeft.scrollHeight / 2) {
//           scrollLeft.scrollTop = 0;
//         }
//         if (scrollRight.scrollTop <= 0) {
//           scrollRight.scrollTop = scrollRight.scrollHeight / 2;
//         }
//       }
//       rafId = requestAnimationFrame(smoothScroll);
//     };

//     rafId = requestAnimationFrame(smoothScroll);
//     return () => cancelAnimationFrame(rafId);
//   }, [isPaused]);

//   const renderStars = (rating) =>
//     Array.from({ length: 5 }, (_, i) => (
//       <span
//         key={i}
//         className={
//           i < rating
//             ? testimonialStyles.activeStar
//             : testimonialStyles.inactiveStar
//         }
//       >
//         <Star className={testimonialStyles.star} />
//       </span>
//     ));

//   const TestimonialCard = ({ testimonial, direction }) => (
//     <div
//       className={`${testimonialStyles.testimonialCard} ${
//         direction === "left"
//           ? testimonialStyles.leftCardBorder
//           : testimonialStyles.rightCardBorder
//       }`}
//     >
//       <div className={testimonialStyles.cardContent}>
//         <img
//           src={testimonial.image}
//           alt={testimonial.name}
//           className={testimonialStyles.avatar}
//         />
//         <div className={testimonialStyles.textContainer}>
//           <div className={testimonialStyles.nameRoleContainer}>
//             <div>
//               <h4
//                 className={`${testimonialStyles.name} ${
//                   direction === "left"
//                     ? testimonialStyles.leftName
//                     : testimonialStyles.rightName
//                 }`}
//               >
//                 {testimonial.name}
//               </h4>
//               <p className={testimonialStyles.role}>{testimonial.role}</p>
//             </div>
//             <div className={testimonialStyles.starsContainer}>
//               {renderStars(testimonial.rating)}
//             </div>
//           </div>

//           <p className={testimonialStyles.quote}>"{testimonial.text}"</p>

//           {/* Stars on small screens beneath text */}
//           <div className={testimonialStyles.mobileStarsContainer}>
//             {renderStars(testimonial.rating)}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//             // 👩‍⚕️ Medical Professionals

//             // 🧑‍💼 Patients
//   return (
//    <div className={testimonialStyles.container}>
//      <div className={testimonialStyles.headerContainer}>
//        <h2 className={testimonialStyles.title}>
//          voices of trust
//        </h2>
//        <p className={testimonialStyles.subtitle}>
//             Real stories from doctors and patients sharing their positive expirience with out healthcare plateform
//        </p>
//      </div>
//    </div>
//   )
// }

// export default Testimonials

import React from 'react'

const Testimonials = () => {
    
  return (
    <div>
        <section class="testimonials ">
  <h2>Health Care Insights</h2>
  <p>Read about Zee Health's success stories, stay informed with the latest news and media updates, and explore informative blogs from our experts.</p>
<br></br>
<br></br>
  <div class="testimonial-container">

    <div class="testimonial-card">
      
      <img src="https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/success-stories/December2024/AndjxHKeJxFxPDaEX1vg.webp?w=1080&q=75" alt="" />
      <div class="user">
       
        <h4>Rahul Sharma</h4>
        <p>"Successfully heart surgery and Kidney Treatment by Dr. Sanjay mehrotra"</p>
        {/* <span>Web Developer</span> */}
      </div>
    </div>
<br></br>
<br></br>
    <div class="testimonial-card">
     
      <img src="https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/success-stories/September2025/oYnCnwV7UF3rNGzxER0l.webp?w=1080&q=75" alt="" />
      <div class="user">
       
        <h4>Priya Singh</h4>
         <p>"Bhutanese Boy Heart Surgery success story"</p>
        {/* <span>Designer</span> */}
      </div>
    </div>
<br></br>
<br></br>
    <div class="testimonial-card">
      
      <img src="https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/success-stories/December2024/Qhp4Hb4VSnavfXBUXJ6B.webp?w=1080&q=75" alt="" />
      <div class="user">
       
        <h4>Aman Verma</h4>
        <p>"Successful Treatment of Thalassemia by Dr Sharat Damodar"</p>
        {/* <span>Entrepreneur</span> */}
      </div>
    </div>
<br></br>
<br></br>

<div class="testimonial-card">
      
      <img src="https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/success-stories/October2025/0S0ErBgUfGF0c4Saf4Qh.webp?w=1080&q=75" alt="" />
      <div class="user">
       
        <h4>Aman Verma</h4>
        <p>"Heart Attack in Young age "</p>
        {/* <span>Entrepreneur</span> */}
      </div>
    </div>

  </div>
</section>
    </div>
  )
}

export default Testimonials