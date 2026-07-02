// import React, { useState } from "react";
// import "./Trans.css";

// export default function Trans() {
//   const [flipped, setFlipped] = useState(false);

//   return (
//     <div className="App">
//       <h2>React Transform Card</h2>
//       <div
//         className={`card-container ${flipped ? "flipped" : ""}`}
//         onClick={() => setFlipped(!flipped)}
//       >
//         <div className="card">
//           <div className="card-front">
//             <h3>Front Side</h3>
//             <p>Click to flip</p>
//           </div>
//           <div className="card-back">
//             <h3>Back Side</h3>
//             <p>Here’s more info!</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from "react";
import Car from "./Car";

function Trans() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "40px" }}>
      <Car
        title="Mountain Escape"
        description="A peaceful retreat in the mountains."
        image="https://media.istockphoto.com/id/2199586292/photo/doctors-and-the-virtual-medical-revolution-and-technological-advances-artificial-intelligence.webp?a=1&b=1&s=612x612&w=0&k=20&c=oKlpMDv3t7KDh-0I7eC_mHLIq6KfqJvWi4wZS7obdiE="
      />
      <Car
        title="Beach Paradise"
        description="Relax by the ocean waves."
        image="https://media.istockphoto.com/id/1418999473/photo/doctors-comforting-disabled-elderly-patient.webp?a=1&b=1&s=612x612&w=0&k=20&c=YwTJIt9-LX4Acp_3ng6BD3_pke2MHOqNMqMgR2adg_g="
      />
      <Car
        title="City Lights"
        description="Explore the vibrant nightlife."
        image="https://plus.unsplash.com/premium_photo-1666299237067-5054e72e4776?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhlYWx0aGNhcmV8ZW58MHx8MHx8fDA%3D"
      />
      <Car
        title="City Lights"
        description="Explore the vibrant nightlife."
        image="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGVhbHRofGVufDB8fDB8fHww"
      />
      <Car
        title="City Lights"
        description="Explore the vibrant nightlife."
        image="https://plus.unsplash.com/premium_photo-1699387204475-9b09a8ef2d7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGhlYWx0aHxlbnwwfHwwfHx8MA%3D%3D"
      />
      <Car
        title="City Lights"
        description="Explore the vibrant nightlife."
        image="https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGhlYWx0aHxlbnwwfHwwfHx8MA%3D%3D"
      />
    </div>
  );
}

export default Trans;

