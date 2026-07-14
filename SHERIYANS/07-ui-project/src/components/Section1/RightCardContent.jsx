import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h2 className="bg-white rounded-full h-14 w-14 text-2xl font-semibold flex justify-center items-center">
        {props.id + 1}
      </h2>
      <div className="mt-70">
        <p className="text-lg leading-relaxed text-white">{props.intro}</p>
      </div>
      <div className="flex justify-between">
        <button
          style={{ backgroundColor: props.color }}
          className="text-white font-semibold px-8 py-2 rounded-full"
        >
          {props.tag}
        </button>
        <button
          style={{ backgroundColor: props.color }}
          className="text-white font-semibold px-3 py-2 rounded-full"
        >
          <i className="ri-arrow-right-line"></i>
        </button>
      </div>
    </div>
  );
};

export default RightCardContent;
