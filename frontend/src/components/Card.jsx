import React from "react";

// import list from "../assets/list.json"
import { motion } from "framer-motion";
import HoverCard from "./HoverCard";


function Card() {
   const list = [
    {
        "id" : 1,
        
        "title":"Cardic Science",
        "description":"We've been at the forefront of heart care for 24+ years, combining advanced technology with expert treatment to deliver the best outcomes..",
        // "imageUrl":"https://th.bing.com/th/id/OIP.ojFvzaAerbeHzLxr7YKe5wHaHa?w=195&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        "imageUrl":"https://media.istockphoto.com/id/1285257615/photo/medical-heart-model-made-from-red-and-blue-metallic-blocks.webp?a=1&b=1&s=612x612&w=0&k=20&c=bWVgh6UFK-VhCCPicCdvcPX1reWd5kzv7rwzotoXXSc="
    },

    {
        "id" : 2,
     
        "title":"Cancer Care ",
        "description":"We excel in cancer care leveraging cutting-edge methods & expertise to offer comprehensive treatment across all oncology specialties.",
        // "imageUrl":"https://th.bing.com/th/id/OIP.YuMfEojz8JlB1CtJp5sr9wHaE7?w=282&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        "imageUrl":"https://images.unsplash.com/photo-1769029259587-6821e9648570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2FuY2VyJTIwY2FyZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    
    {
        "id" : 3,
       
        "title":"Neuro Science ",
        "description":"We offer specialised care for a wide range of neurological disorders in adults & children and are equipped with advanced technologies.",
        // "imageUrl":"https://th.bing.com/th/id/OIP.GtarxIQOUeDa4miKDndk2AHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        "imageUrl":"https://plus.unsplash.com/premium_photo-1733342533441-c4309b51da17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmV1cm9zY2llbmNlfGVufDB8fDB8fHww"
      
    },
    {
        "id" : 4,
        
        "title":"orthopaedics",
        "description":"As leaders in orthopaedics, we offer care for bone, joint & spine issues, supported by a team of experts and state-of-the-art facilities.",
        // "imageUrl":"https://thumbs.dreamstime.com/b/hip-bone-line-icon-vector-illustration-logo-design-joint-sketch-247891368.jpg"
        "imageUrl":"https://media.istockphoto.com/id/512749661/photo/taking-on-the-trail-one-knee-at-a-time.webp?a=1&b=1&s=612x612&w=0&k=20&c=mfzne55LPUp49o-CiwSvReMUcPPn2Wkn_IcIEw1wSEo="
    },
     {
        "id" : 5,
        
        "title":"Gastro science",
        "description":"As leaders in orthopaedics, we offer care for bone, joint & spine issues, supported by a team of experts and state-of-the-art facilities.",
        // "imageUrl":"https://th.bing.com/th/id/OIP.5YGuPsAvaWdI3FMm163k0QHaHa?w=207&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        "imageUrl":"https://media.istockphoto.com/id/1199836868/photo/human-stomach-anatomy.webp?a=1&b=1&s=612x612&w=0&k=20&c=xL5unkVp7UGqWYoNbjoUA4KK4A8sEVIA3f_XzdAxtD4="
    },
     {
        "id" : 6,
        
        "title":"Respiratory science",
        "description":"As leaders in orthopaedics, we offer care for bone, joint & spine issues, supported by a team of experts and state-of-the-art facilities.",
        // "imageUrl":"https://th.bing.com/th/id/OIP.lxGTB6Z81ON_i-NEIzLv8AHaHa?w=156&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
        "imageUrl":"https://media.istockphoto.com/id/1337428741/photo/human-respiratory-system-lungs-anatomy.webp?a=1&b=1&s=612x612&w=0&k=20&c=XhKv-HQSm9Nlr9Uxl5MTFb8i32rWM4ChAeHRBexBrNU="
    }
   
]
  return (
    // <div className=" ">
    //   <div className="  max-w-screen-3xl mx-auto md:px-20 px-4  ">
      
    //     <div className=" mt-8 grid grid-cols-1 md:grid-cols-3 gap-10 py-4">
    //       {
    //        list.map((item)=>(
            
    //         <HoverCard key={item.id} item={item}/>
           
    //        ))
    //       }
    //     </div>
    //   </div>
    // </div>
     <div className="card-containerr ">
      {list.map((item) => (
        <motion.div
          key={item.id}
          className="carder"
          // whileHover={{ y: -20, scale: 1.05 }} // upward motion + scale
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img src={item.imageUrl} alt={item.title} />
          <motion.div
            className="card-textt"
            initial={{ y: 100, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ type: "tween", duration: 0.4 }}
          >
                <div className="depart-name">{item.name}</div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
          
        </motion.div>
      ))}
    </div>
  );
}

export default Card;
