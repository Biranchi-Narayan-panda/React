import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const formSubmited = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details });
    setTask(copyTask);
    console.log(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteNote=(idx)=>{
   const copyTask=[...task];
   copyTask.splice(idx,1);
   setTask(copyTask)
  }

  return (
    <div className="h-screen p-1 w-full bg-black flex">
      <div className="h-[700PX] w-2xl m-10 p-3 rounded-2xl">
        <form
          className="flex flex-col gap-3 text-white"
          onSubmit={(e) => {
            formSubmited(e);
          }}
        >
          <h1 className="m-3 ml-0 text-4xl font-bold">Add Notes</h1>
          <input
            className="border border-gray-300 px-3 py-2 h-20 text-4xl rounded mt-2 text-white font-bold"
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="border border-gray-300 rounded px-3 py-2 h-90 text-2xl mt-5 text-white font-medium"
            placeholder="Enter your note here..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>
          <button className="bg-blue-500 active:scale-95 text-white px-4 py-4 rounded mt-7 hover:bg-blue-600">
            Add Note
          </button>
        </form>
      </div>
      <div className="h-[700PX] w-2xl rounded-2xl m-10 p-3">
        <h1 className="text-4xl font-bold text-white m-3">Your Notes. . .</h1>
        <div className="mt-5 p-3 rounded h-[600PX] w-full flex flex-wrap gap-2 overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between relative h-62 w-48 leading-tight text-black p-3 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                <div>
                  <h3 className="font-extrabold text-xl mt-6 underline">
                    {elem.title}{" "}
                  </h3>
                  <p className="mt-2 text-[13.1px] text-black">
                    {elem.details}
                  </p>
                </div>
                <button onClick={()=>{
                  deleteNote(idx);
                }} className="w-full h-7 active:scale-95 bg-red-600 rounded text-white font-bold text-xl">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
