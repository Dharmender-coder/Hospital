// // import axios from "axios";
// // import React, { useEffect } from "react";
// // import { useState } from "react";
// // import { toast } from "react-toastify";

// // const AppointmentForm = () => {
// //   const [firstName, setFirstName] = useState("");
// //   const [lastName, setLastName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [phone, setPhone] = useState("");
// //   const [nic, setNic] = useState("");
// //   const [dob, setDob] = useState("");
// //   const [gender, setGender] = useState("");
// //   const [appointmentDate, setAppointmentDate] = useState("");
// //   const [department, setDepartment] = useState("Pediatrics");
// //   const [doctorFirstName, setDoctorFirstName] = useState("");
// //   const [doctorLastName, setDoctorLastName] = useState("");
// //   const [address, setAddress] = useState("");
// //   const [hasVisited, setHasVisited] = useState(false);

// //   const departmentsArray = [
// //     "Pediatrics",
// //     "Orthopedics",
// //     "Cardiology",
// //     "Neurology",
// //     "Oncology",
// //     "Radiology",
// //     "Physical Therapy",
// //     "Dermatology",
// //     "ENT",
// //   ];

// //   const [doctors, setDoctors] = useState([]);
// //   useEffect(() => {
// //     const fetchDoctors = async () => {
// //       const { data } = await axios.get(
// //         "http://localhost:4000/api/v1/user/doctors",
// //         { withCredentials: true }
// //       );
// //       setDoctors(data.doctors);
// //       console.log(data.doctors);
// //     };
// //     fetchDoctors();
// //   }, []);
// //   const handleAppointment = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const hasVisitedBool = Boolean(hasVisited);
// //       const { data } = await axios.post(
// //         "http://localhost:4000/api/v1/appointment/post",
// //         {
// //           firstName,
// //           lastName,
// //           email,
// //           phone,
// //           nic,
// //           dob,
// //           gender,
// //           appointment_date: appointmentDate,
// //           department,
// //           doctor_firstName: doctorFirstName,
// //           doctor_lastName: doctorLastName,
// //           hasVisited: hasVisitedBool,
// //           address,
// //         },
// //         {
// //           withCredentials: true,
// //           headers: { "Content-Type": "application/json" },
// //         }
// //       );
// //       toast.success(data.message);
// //       setFirstName(""),
// //         setLastName(""),
// //         setEmail(""),
// //         setPhone(""),
// //         setNic(""),
// //         setDob(""),
// //         setGender(""),
// //         setAppointmentDate(""),
// //         setDepartment(""),
// //         setDoctorFirstName(""),
// //         setDoctorLastName(""),
// //         setHasVisited(""),
// //         setAddress("");
// //     } catch (error) {
// //       toast.error(error.response.data.message);
// //     }
// //   };

// //   return (
// //     <>
// //       <div className="container form-component appointment-form">
// //         <h2>Appointment</h2>
// //         <form onSubmit={handleAppointment}>
// //           <div>
// //             <input
// //               type="text"
// //               placeholder="First Name"
// //               value={firstName}
// //               onChange={(e) => setFirstName(e.target.value)}
// //             />
// //             <input
// //               type="text"
// //               placeholder="Last Name"
// //               value={lastName}
// //               onChange={(e) => setLastName(e.target.value)}
// //             />
// //           </div>
// //           <div>
// //             <input
// //               type="text"
// //               placeholder="Email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //             />
// //             <input
// //               type="number"
// //               placeholder="Mobile Number"
// //               value={phone}
// //               onChange={(e) => setPhone(e.target.value)}
// //             />
// //           </div>
// //           <div>
// //             <input
// //               type="number"
// //               placeholder="NIC"
// //               value={nic}
// //               onChange={(e) => setNic(e.target.value)}
// //             />
// //             <input
// //               type="date"
// //               placeholder="Date of Birth"
// //               value={dob}
// //               onChange={(e) => setDob(e.target.value)}
// //             />
// //           </div>
// //           <div>
// //             <select value={gender} onChange={(e) => setGender(e.target.value)}>
// //               <option value="">Select Gender</option>
// //               <option value="Male">Male</option>
// //               <option value="Female">Female</option>
// //             </select>
// //             <input
// //               type="date"
// //               placeholder="Appointment Date"
// //               value={appointmentDate}
// //               onChange={(e) => setAppointmentDate(e.target.value)}
// //             />
// //           </div>
// //           <div>
// //             <select
// //               value={department}
// //               onChange={(e) => {
// //                 setDepartment(e.target.value);
// //                 setDoctorFirstName("");
// //                 setDoctorLastName("");
// //               }}
// //             >
// //               {departmentsArray.map((depart, index) => {
// //                 return (
// //                   <option value={depart} key={index}>
// //                     {depart}
// //                   </option>
// //                 );
// //               })}
// //             </select>
// //             {/* <select
// //               value={`${doctorFirstName} ${doctorLastName}`}
// //               onChange={(e) => {
// //                 const [firstName, lastName] = e.target.value.split(" ");
// //                 setDoctorFirstName(firstName);
// //                 setDoctorLastName(lastName);
// //               }}
// //               disabled={!department}
// //             >
// //               <option value="">Select Doctor</option>
// //               {doctors
// //                 .filter((doctor) => doctor.doctorDepartment === department)
// //                 .map((doctor, index) => (
// //                   <option
// //                     value={`${doctor.firstName} ${doctor.lastName}`}
// //                     key={index}
// //                   >
// //                     {doctor.firstName} {doctor.lastName}
// //                   </option>
// //                 ))}
// //             </select> */}
// //             <select
// //               value={JSON.stringify({
// //                 firstName: doctorFirstName,
// //                 lastName: doctorLastName,
// //               })}
// //               onChange={(e) => {
// //                 const { firstName, lastName } = JSON.parse(e.target.value);
// //                 setDoctorFirstName(firstName);
// //                 setDoctorLastName(lastName);
// //               }}
// //               disabled={!department}
// //             >
// //               <option value="">Select Doctor</option>
// //               {doctors
// //                 .filter((doctor) => doctor.doctorDepartment === department)
// //                 .map((doctor, index) => (
// //                   <option
// //                     key={index}
// //                     value={JSON.stringify({
// //                       firstName: doctor.firstName,
// //                       lastName: doctor.lastName,
// //                     })}
// //                   >
// //                     {doctor.firstName} {doctor.lastName}
// //                   </option>
// //                 ))}
// //             </select>
// //           </div>
// //           <textarea
// //             rows="10"
// //             value={address}
// //             onChange={(e) => setAddress(e.target.value)}
// //             placeholder="Address"
// //           />
// //           <div
// //             style={{
// //               gap: "10px",
// //               justifyContent: "flex-end",
// //               flexDirection: "row",
// //             }}
// //           >
// //             <p style={{ marginBottom: 0 }}>Have you visited before?</p>
// //             <input
// //               type="checkbox"
// //               checked={hasVisited}
// //               onChange={(e) => setHasVisited(e.target.checked)}
// //               style={{ flex: "none", width: "25px" }}
// //             />
// //           </div>
// //           <button style={{ margin: "0 auto" }}>GET APPOINTMENT</button>
// //         </form>
// //       </div>
// //     </>
// //   );
// // };

// // export default AppointmentForm;


// import React, { useState } from "react";

// function  AppointmentForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     date: "",
//     time: "",
//     notes: ""
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const validate = () => {
//     let newErrors = {};
//     if (!formData.name) newErrors.name = "Name is required";
//     if (!formData.email) newErrors.email = "Email is required";
//     if (!formData.date) newErrors.date = "Date is required";
//     if (!formData.time) newErrors.time = "Time is required";
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//     } else {
//       setErrors({});
//       console.log("Appointment booked:", formData);
//       alert("Appointment booked successfully!");
//       setFormData({ name: "", email: "", date: "", time: "", notes: "" });
//     }
//   };

//   return (
//    <div className="background1 ">
//      <form className="new border-2  " onSubmit={handleSubmit}  style={{ maxWidth: "600px", margin: " auto",  }}>
//       <h2>Book An Appointment</h2>

//       <div >
//         <label>Name:</label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
          
//         />
//         {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
//       </div>

//       <div>
//         <label>Email:</label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//         {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
//       </div>

//       <div>
//         <label>Date:</label>
//         <input
//           type="date"
//           name="date"
//           value={formData.date}
//           onChange={handleChange}
//         />
//         {errors.date && <p style={{ color: "red" }}>{errors.date}</p>}
//       </div>

//       <div>
//         <label>Time:</label>
//         <input
//           type="time"
//           name="time"
//           value={formData.time}
//           onChange={handleChange}
//         />
//         {errors.time && <p style={{ color: "red" }}>{errors.time}</p>}
//       </div>

//       <div>
//         <label>Notes:</label>
//         <textarea
//           name="notes"
//           value={formData.notes}
//           onChange={handleChange}
//         />
//       </div>

//       <button className="appoint" type="submit">Book Appointment</button>
//     </form>
//    </div>
//   );
// }

// export default  AppointmentForm;

import React, { useState } from "react";
import { motion } from "framer-motion";

const AppointmentForm= () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    date: "",
    department: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booked successfully!");
  };

  return (
    <div className="background1">
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 1 }}
      transition={{ duration: 0.9 }}
      className="form-container"
      style={{
        maxWidth: "600px",
       
        margin: "50px auto",
        padding: "20px",
        borderRadius: "30px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        background: "rgba(255,255,255,0.2)",
        backdropFilter: "blur(10px)",
        
      }}
    >
      <motion.h2
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.9 }}
        style={{ textAlign: "center", marginBottom: "20px" }}
      >
        Hospital Appointment
      </motion.h2>

      {/* <form onSubmit={handleSubmit}> */}
      <div className="">
         <form className="new   " onSubmit={handleSubmit}  >
        {["name", "phone", "date", "department"].map((field, index) => (
          <motion.div
            key={field}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.7 }}
            style={{ marginBottom: "15px" }}
          >
            <label style={{ display: "block", marginBottom: "5px" }}>
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type={field === "date" ? "date" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid black",
              }}
            />
          </motion.div>
        ))}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          style={{
            width: "30%",
            padding: "12px",
            borderRadius: "5px",
            border: "none",
            background: "#0066cc",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Book Appointment
        </motion.button>
      </form>
      </div>
    </motion.div>
    </div>
  );
};

export default AppointmentForm;