import React from "react";

const Services = () => {
  const services = [
    {
      id: 1,
      url: "https://plus.unsplash.com/premium_photo-1722728217870-459b2835f52b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aW50ZXJuYWwlMjBvcmdhbnxlbnwwfHwwfHx8MA%3D%3D",
      title: "Cardic science",
     
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1598884143267-586d90a32141?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FuY2VyJTIwY2FyZXxlbnwwfHwwfHx8MA%3D%3D",
      title: "Cancer Care",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmV1cm9zY2llbmNlfGVufDB8fDB8fHww",
      title: "Neuro Sciences",
    },
    // {
    //   id: 4,
    //   url: "https://saree.com/cdn/shop/files/KRTGK1835_2_589c0814-0a5d-46ff-a874-28d6e857c3b9_1370x.jpg?v=1764243450",
    //   title: "Gastro Sciences",
    // },
    // {
    //   id: 5,
    //   url: "https://saree.com/cdn/shop/files/MNGI1248_2_55d9e61d-893b-40b7-af69-c235bd942fec_1370x.jpg?v=1759234962",
    //   title: "Orthopaedics",
    // },
    // {
    //   id: 6,
    //   url: "https://saree.com/cdn/shop/files/KRTGJ1826_2_3aca21db-dedd-47ff-b667-830ad4155c60_1370x.jpg?v=1765198208",
    //   title: "",
    // },
  ];
  return (
    <>
      <div className=" services  ">
        <h2 className="testimonials font-bold">OUR CENTER OF EXCELLENCE</h2>
        <div className="banner ">
          {services.map((element) => {
            return (
              <div className="item" key={element.id}>
                <h3>{element.title} </h3>
              
                
                <img src={element.url} alt={element.title} />
              
              </div>
              
            );
            
          })}
        </div>
       
      </div>
    </>
  );
};

export default Services;
