import React, { useState } from "react";
import Card from "./Components/Card";

const App = () => {
  const [UserName, setUserName] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [userRole, setUserRole] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const [allUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    
    const oldUsers = [...allUsers];
    oldUsers.push({UserName, imgUrl, userRole, userDesc});
    console.log(oldUsers);
    setAllUsers(oldUsers);
    

    setImgUrl("");
    setUserDesc("");
    setUserRole("");
    setUserName("");
  };

  const deleteEvent = (idx) => {
    // console.log("delete called", idx);
    const oldUsers = [...allUsers];
    oldUsers.splice(idx, 1);
    setAllUsers(oldUsers);
  }

  return (
    <div className="h-screen p-3 bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="p-2 flex flex-wrap justify-center"
      >
        <input
          value={UserName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Your Name"
        />
        <input
          value={imgUrl}
          onChange={(e)=>{
            setImgUrl(e.target.value)
          }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Image URL"
        />
        <input
        value={userRole}
        onChange={(e)=>{
          setUserRole(e.target.value)
        }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Your Current Role"
        />
        <input
        value={userDesc}
        onChange={(e)=>{
          setUserDesc(e.target.value)
        }}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Some Description (About Yourself)"
        />

        <button className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[91%] bg-emerald-500 active:scale-95 text-black">
          Submit
        </button>
      </form>

      <div className="p-2 flex flex-wrap m-18 justify-start">
       
       {allUsers.map(function(elem, idx){
        return <Card key={idx} imgUrl={elem.imgUrl} UserName={elem.UserName} userRole={elem.userRole} userDesc={elem.userDesc} deleteEvent={()=>deleteEvent(idx)}/>;
       })}

      </div>
    </div>
  );
};

export default App;
