import React from "react";
import Rightpart from "./Rightpart";
import Leftpart from "./Leftpart";

const Middle = () => {
  return (
    <div className="h-10/12 w-11.5/1 p-5 m-5">
      <div className="flex justify-between gap-1.5">
        <Leftpart />
        <Rightpart />
      </div>
    </div>
  );
};

export default Middle;
