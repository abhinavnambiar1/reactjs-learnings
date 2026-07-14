import React from "react";
import Card from "./components/Card";
import Navbar from "./components/Navbar";

const App = () => {
  const name = "Abhinav Nambiar";
  const age = 22;

  return (
    <>
      <h1>
        Hi! My name is {name}. I'm {age} year old!
      </h1>
      <Navbar />
      <Card />
    </>
  );
};

export default App;
