import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  return (
    <div
      id="right"
      className="h-full flex flex-nowrap overflow-x-auto gap-7 w-2/3"
    >
      {props.users.map(function (elem, idx) {
        return (
          <RightCard
            key={idx}
            id={idx}
            image={elem.img}
            tag={elem.tag}
            color={elem.color}
            intro={elem.intro}
            count={elem.count}
          />
        );
      })}
    </div>
  );
};

export default RightContent;
