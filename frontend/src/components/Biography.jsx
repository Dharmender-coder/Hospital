import React from "react";

const Biography = ({imageUrl}) => {
  return (
    < >
      {/* <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            blanditiis sequi aperiam. Debitis fugiat harum ex maxime illo
            consequatur mollitia voluptatem omnis nihil nesciunt beatae esse
            ipsam, sapiente totam aspernatur porro ducimus aperiam nisi. Ex
            magnam voluptatum consectetur reprehenderit fugiat recusandae aut
            similique illum natus velit, praesentium nostrum nesciunt. Deleniti,
            nesciunt laboriosam totam iusto!
          </p>
          <p>We are all in 2024!</p>
          <p>We are working on a MERN STACK PROJECT.</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            assumenda exercitationem accusamus sit repellendus quo optio dolorum
            corporis corrupti. Quas similique vel minima veniam tenetur
            obcaecati atque magni suscipit laboriosam! Veniam vitae minus nihil
            cupiditate natus provident. Ex illum quasi pariatur odit nisi
            voluptas illo qui ipsum mollitia. Libero, assumenda?
          </p>
          <p>Lorem ipsum dolor sit amet!</p>
          <p>Coding is fun!</p>
        </div>
      </div> */}
      

       <div className=" container biography ">
        <div className="banner">
          {/* <img  src={imageUrl} alt="whoweare" /> */}
          <img  src="https://images.unsplash.com/photo-1637059824899-a441006a6875?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGRvY3RvcnN8ZW58MHx8MHx8fDA%3D" alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h2>Who We Are</h2>
          <p>
            Back in the day, we realised that just as innovation in medical
            science is elementary to the growth of healthcare, we need to bring
            innovation in how we take quality healthcare to everyone. 
            We realised that it is not merely a transaction of health services
            between a patient and doctor. It is trust that fosters a healthy
            relationship in the journey of health.
          </p>
          <p>We are all in 2024!</p>
          {/* <p>We are working on a MERN STACK PROJECT.</p> */}
          <p>
            As we move with the times, we realise that technology has a huge role in making our services way
            more efficient. And by its application, way more human as well. 
           
            We have a dream. Our dream is to be available to you round the clock,
            wherever you are and whenever you want. We want to be just one tap
            away from you, and this will be the beginning of consumer-centric
            healthcare.
          </p>
          <br></br>
          <p>Taka care</p>
          <br></br>
          <p className="font-bold text-2xl">Dr. Devi Prasad Shetty</p>
          <p>Founder and Chairman</p>
        </div>
      </div>
    </>
  );
};

export default Biography;
