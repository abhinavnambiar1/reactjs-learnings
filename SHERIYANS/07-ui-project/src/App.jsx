import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const users = [
    {
      count: "1",
      img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHMlMjBzb2xvJTIwdmVydGljYWwlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D",
      color: "blue",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Satisfied now !!!",
      tag: "Satisfied",
    },
    {
      count: "2",
      img: "https://plus.unsplash.com/premium_photo-1661593195372-874ca9d29713?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA5fHxwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      color: "lightseagreen",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. ! Underserved now !!!",
      tag: "Underserved",
    },
    {
      count: "3",
      img: "https://images.unsplash.com/flagged/photo-1553642618-de0381320ff3?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color: "indigo",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Underbanked now !!!",
      tag: "Underbanked",
    },
    {
      count: "4",
      img: "https://images.unsplash.com/photo-1508835277982-1c1b0e205603?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIyfHxwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      color: "orange",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Engineer !!!",
      tag: "Engineer",
    },
    {
      count: "5",
      img: "https://images.unsplash.com/photo-1656918358725-faeeadfdfee8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQwfHxwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      color: "red",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Developer !!!",
      tag: "Developer",
    },
    {
      count: "6",
      img: "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTY4fHxwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      color: "crimson",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Designer !!!",
      tag: "Designer",
    },
  ];

  return (
    <div>
      <Section1 users={users} />
    </div>
  );
};

export default App;
