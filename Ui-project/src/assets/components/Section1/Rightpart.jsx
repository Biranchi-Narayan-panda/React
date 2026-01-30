import React from "react";
import { ArrowRight } from "lucide-react";

const Rightpart = () => {
  return (
    <div className="w-4/6 h-[400PX] ">
      <div className=" h-11/12 m-5 flex justify-around items-center relative">
        <div className=" h-11/12 w-3/12 rounded-3xl overflow-hidden ">
          <img
            className="h-full object-cover"
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
        </div>
        <div className="h-11/12 w-3/12 rounded-3xl absolute left-6 flex flex-col justify-between p-4">
        <div className="w-fit border-2 rounded-full">1</div>
        <div className="text-sm"><p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Error laborum reiciendis nisi ab quia ipsam!</p></div>
        <div className="flex justify-between">
            <h3 className="font-light text-sm bg-amber-100 rounded-4xl">Satishfied</h3>
            <ArrowRight className="bg-amber-100 rounded-4xl"/>
        </div>
        </div>

        <div className=" h-11/12 w-3/12 rounded-3xl overflow-hidden ">
          <img
            className="h-full object-cover"
            src="https://plus.unsplash.com/premium_photo-1669704098750-7cd22c35422b?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
        </div>
        <div className="h-11/12 w-3/12 rounded-3xl absolute flex flex-col justify-between p-4">
          <div className="w-fit border-2 rounded-full">2</div>
        <div className="text-sm"><p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Error laborum reiciendis nisi ab quia ipsam!</p></div>
        <div className="flex justify-between">
            <h3 className="font-light text-sm bg-amber-100 rounded-4xl">Undefined</h3>
            <ArrowRight className="bg-amber-100 rounded-4xl"/>
        </div>
        </div>

        <div className=" h-11/12 w-3/12 rounded-3xl overflow-hidden ">
          <img
            className="h-full object-cover"
            src="https://images.unsplash.com/photo-1562572159-4efc207f5aff?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
          />
        </div>
        <div className="h-11/12 w-3/12 rounded-3xl absolute right-6 flex flex-col justify-between p-4">
          <div className="w-fit border-2 rounded-full">3</div>
        <div className="text-sm "><p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Error laborum reiciendis nisi ab quia ipsam!</p></div>
        <div className="flex justify-between">
            <h3 className="font-light text-sm bg-amber-100 rounded-4xl">Undercovered</h3>
            <ArrowRight className="bg-amber-100 rounded-4xl "/>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Rightpart;
