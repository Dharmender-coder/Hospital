import React from "react";


const HoverCard = ({item }) => {
  return (
    <div className="" >
      
    <div className="hover-card " style={{ backgroundImage: `url(${item.imageUrl})` }}>
      
      <div className="hover-card-overlay">
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </div>
    </div>
    </div>
  );
};

export default HoverCard;
