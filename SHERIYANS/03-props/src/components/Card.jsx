import React from "react";

const Card = (props) => {
  console.log(props);
  console.log(props.user, props.age);

  return (
    <div className="parent">
      <div className="card">
        <img src={props.img}></img>
        <h1>{props.user}</h1>
        <p>I am {props.age} years old</p>
        <button>View Profile</button>
      </div>
    </div>
  );
};

export default Card;
