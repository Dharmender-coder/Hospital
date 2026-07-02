import React from "react";
import { Link } from "react-router-dom";
import { FaLocationArrow, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const hours = [
    {
      id: 1,
      day: "Our Network",
      // time: "9:00 AM - 11:00 PM",
    },
    {
      id: 2,
      day: "Make a Enquiry",
      // time: "12:00 PM - 12:00 AM",
    },
    {
      id: 3,
      day: "Find a Doctor",
      // time: "10:00 AM - 10:00 PM",
    },
    {
      id: 4,
      day: "Book A Appointment",
      // time: "9:00 AM - 9:00 PM",
    },
    {
      id: 5,
      day: "Video Consultation",
      // time: "3:00 PM - 9:00 PM",
    },
    // {
    //   id: 6,
    //   day: "Feedback",
    //   time: "9:00 AM - 3:00 PM",
    // },
  ];

  return (
    <>
      <footer className={" "}>
        <hr />
        <div className="content">
          <div>
            <img src="/logo.png" alt="logo" className="logo-img" />
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <Link to={"/"}>Home</Link>
              <Link to={"/appointment"}>Appointment</Link>
              <Link to={"/about"}>About</Link>
            </ul>
          </div>
          <div>
            <h4>Patient Guide</h4>
            <ul>
              {hours.map((element) => (
                <li key={element.id}>
                  <span>{element.day}</span>
                  <span>{element.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Common Searches</h4>
            <div>
              <span>Chest-Pain</span>
            </div>
            <br></br>
            <div>
              <span>Heart Attack</span>
            </div>
            <br></br>
            <div>
              <span>Varicose Veins</span>
            </div>
            <br></br>
            <div>
              <span>Thyroid Problems</span>
            </div>
          </div>

          <div>
            <h4>For medical professionals</h4>
            <div>
              <span>Academics</span>
            </div>
            <br></br>
            <div>
              <span>Clinical Research</span>
            </div>
          </div>

<ul>
          <div>
            <h4>Contact</h4>
            <div>
              <FaPhone />
              <span>999-999-9999</span>
            </div>
            <div>
              <MdEmail />
              <span>zeelab@gmail.com</span>
            </div>
            <div>
              <FaLocationArrow />
              <span>Toronto, Canada</span>
            </div>
          </div>
</ul>
          
        </div>
      </footer>
    </>
  );
};

export default Footer;
