import React, { useContext } from "react";
// import Hero from "../components/Hero";
import Biography from "../components/Biography";
import MessageForm from "../components/MessageForm";
import Departments from "../components/Departments";
import Messagecomp from "../components/Messagecomp";



// import Services from "../components/Services";
import Certification from "../components/Certification";
import Hero1 from "../components/Hero1";
import HoverCard from "../components/HoverCard";
import Card from "../components/Card";
import Test from "../components/Test";



const Home = () => {
  return (
    <div className=" ">
      {/* <Hero
        title={
          "Welcome to ZeeCare Medical Institute | Your Trusted Healthcare Provider"
        }
        imageUrl={"/hero.png"}
      /> */}
      <Hero1/>
      <Biography imageUrl={"/about.png"} />
      <Departments />
      
  
      
      
      
       {/* <div style={{ display: "flex", gap: "20px" }} >
        <HoverCard
        title="Cardic Science"
        description="We've been at the forefront of heart care for 24+ years, combining advanced technology with expert treatment to deliver the best outcomes.."
        imageUrl={"https://th.bing.com/th/id/OIP.ojFvzaAerbeHzLxr7YKe5wHaHa?w=195&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
      />
      <HoverCard
        title="Cancer Care "
        description="We excel in cancer care leveraging cutting-edge methods & expertise to offer comprehensive treatment across all oncology specialties."
        imageUrl={"https://th.bing.com/th/id/OIP.YuMfEojz8JlB1CtJp5sr9wHaE7?w=282&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
      />
     
      <HoverCard
        title="Neuro Science "
        description="We offer specialised care for a wide range of neurological disorders in adults & children and are equipped with advanced technologies."
        imageUrl={"https://th.bing.com/th/id/OIP.GtarxIQOUeDa4miKDndk2AHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
      />
      <HoverCard
        title="orthopaedics"
        description="As leaders in orthopaedics, we offer care for bone, joint & spine issues, supported by a team of experts and state-of-the-art facilities."
        imageUrl={"https://thumbs.dreamstime.com/b/hip-bone-line-icon-vector-illustration-logo-design-joint-sketch-247891368.jpg"}
      />
    </div> */}
      {/* <Services/> */}
     
      <Test/>
      <Messagecomp />
          <br></br>
          <br></br>
          <br></br>
      <Card/>
      
      <Certification/>
    
    </div>
  );
};

export default Home;
