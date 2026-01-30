import React from "react";
import axios from "axios";
import { useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=3&limit=30"
    );

    setUserData(response.data);

    console.log(response.data);
  };

  let printUserData = "No Data Available Now";

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div className="h-50 w-50 m-5">
          <img
            className="bg-white h-full w-full object-cover"
            src={elem.download_url}
            alt=""
          />
          <h2>{elem.author}</h2>
        </div>
      );
    });
  }

  return (
    <div className="overflow-auto bg-black h-screen p-4 text-white">
      <button
        className="m-10 bg-red-500 p-5 border-4 active:scale-95 rounded-2xl "
        onClick={getData}
      >
        Get Data
      </button>

      <div className="flex flex-wrap m-5 font-bold text-lg">{printUserData}</div>
    </div>
  );
};

export default App;
