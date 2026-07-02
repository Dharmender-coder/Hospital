import React from "react";
import Hero from "../components/Hero";
import AppointmentForm from "../components/AppointmentForm";
import Testimonials from "../components/Testimonials";
import Heroo from "../components/heroo";
// import Trans from "../components/Trans";


const Appointment = () => {
  return (
    <>
      {/* <Hero
        title={"Schedule Your Appointment | ZeeCare Medical Institute"}
        imageUrl={"/signin.png"}
      /> */}
      <Heroo/>
      <Testimonials/>
      <AppointmentForm/>
      {/* <Trans/> */}
    </>
  );
};

export default Appointment;
