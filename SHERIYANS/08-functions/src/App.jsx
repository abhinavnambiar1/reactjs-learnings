import React from "react";

const App = () => {
  const inputChanging = (elem) => {
    console.log(elem.target.value);
  };

  const pageScrolling = (elem) => {
    // console.log("Page is scrolling at ", elem.deltaY);

    if (elem > 0) {
      console.log("Page is scrolling downwards");
    } else {
      console.log("Page is scrolling upwards");
    }
  };

  return (
    <div>
      <input
        onChange={inputChanging}
        type="text"
        name=""
        id=""
        placeholder="Enter Name"
      />

      <div
        onMouseMove={(elem) => {
          console.log(elem.clientX, elem.clientY);
        }}
        className="box"
      ></div>

      <div
        onWheel={(elem) => {
          pageScrolling(elem.deltaY);
        }}
      >
        <div className="page1"></div>
        <div className="page2"></div>
        <div className="page3"></div>
      </div>
    </div>
  );
};

export default App;
