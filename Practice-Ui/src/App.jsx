import React from "react";
import { FaArrowDown } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";

const App = () => {
  return (
    <header className="max-w-[1500px] mx-auto px-10">
      <nav className="flex justify-between mt-4 bg-gray-100 items-center h-20 px-10">
        <div><img className="w-18" src="logo.png" alt="image" /></div>
        <div>
          <ul className="flex gap-10 pr-150 font-medium">
            <li>About me</li>
            <li>Protfolio</li>
            <li>Service</li>
            <li>Blog</li>
          </ul>
        </div>

        <h1 className="flex items-center font-medium gap-1">
          Book a call <span><MdArrowOutward /></span>
        </h1>
      </nav>
      <div className="bg-gray-100 h-[85vh] w-full relative">
        <div className="top flex gap-10 pt-20 px-50">
          <div className="flex flex-col">
            <h1 className="text-5xl">+200</h1>
            <p className="px-6">Project completed</p>
          </div>
          <div className="flex flex-col">
            <h1 className="text-5xl">+50</h1>
            <p className="px-6">Startup raise</p>
          </div>
        </div>
        <div className="middle px-50 pt-10">
          <h2 className="text-[10rem] font-light">Hello</h2>
          <p className="font-medium">- it's D.Nova a design wizerd</p>
        </div>
        <div className="buttom flex pt-15 gap-3">
          <p className="pl-52 pt-15">Scroll down</p>
          <FaArrowDown className="text-sm mt-17" />
        </div>
      </div>
      <img className="absolute bottom-8 right-30 h-170 w-210" src="image.png" alt="image" />
    </header>
  );
};

export default App;
