// import axios from "axios";
// import React, { useContext, useState } from "react";
// import { toast } from "react-toastify";
// import { Context } from "../main";
// import { Link, useNavigate, Navigate } from "react-router-dom";

// const Login = () => {
//   const { isAuthenticated, setIsAuthenticated } = useContext(Context);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const navigateTo = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await axios
//         .post(
//           "http://localhost:4000/api/v1/user/login",
//           { email, password, confirmPassword, role: "Patient" },
//           {
//             withCredentials: true,
//             headers: { "Content-Type": "application/json" },
//           }
//         )
//         .then((res) => {
//           toast.success(res.data.message);
//           setIsAuthenticated(true);
//           navigateTo("/");
//           setEmail("");
//           setPassword("");
//           setConfirmPassword("");
//         });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   if (isAuthenticated) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <div className="background">
//       <div className="container form-component login-form new ">
//         <h2>Sign In</h2>
//         <p>Please Login To Continue</p>
//         <p>
//           stay informed with the latest news and media updates, and explore informative blogs from our experts.
//         </p>
//         <form className="new" onSubmit={handleLogin}>
//           <input
//             type="text"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />
          // <div
          //   style={{
          //     gap: "10px",
          //     justifyContent: "flex-end",
          //     flexDirection: "row",
          //   }}
          // >
          //   <p style={{ marginBottom: 0 }}>Not Registered?</p>
          //   <Link
          //     to={"/register"}
          //     style={{ textDecoration: "none", color: "#271776ca" }}
          //   >
          //     Register Now
          //   </Link>
          // </div>
          // <div style={{ justifyContent: "center", alignItems: "center" }}>
          //   <button type="submit">Login</button>
          // </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", formData);
    // 🔑 Replace with your API call
  };

  return (
    <section className="hero">
      {/* Hero Text */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="hero-title">
          Welcome to <span>ZEECARE</span>
        </h1>
        <p className="hero-subtitle">
          We are your partners in good health
        </p>
      </motion.div>

      {/* Login Form */}
      <motion.div
        className="hero-form"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
          />
          <motion.button
            type="submit"
            className="btnn"
            // whileHover={{ scale: 1.05 }}
            // whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.button>
           <div
            style={{
              gap: "10px",
              justifyContent: "flex-end",
              flexDirection: "row",
            }}
          >
            <p style={{ marginBottom: 0 }}>Not Registered?</p>
            <Link
              to={"/register"}
              style={{ textDecoration: "none", color: "#271776ca" }}
            >
              Register Now
            </Link>
          </div>
          {/* <div style={{ justifyContent: "center", alignItems: "center" }}>
            <button type="submit">Login</button>
          </div> */}
        </form>
      </motion.div>
    </section>
  );
}


