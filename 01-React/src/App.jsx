import React from "react";
import Card from "./Components/Card";

const App = () => {
  const users = [
    {
      id: 1,
      name: "Biranchi Panda",
      username: "@biranchi_dev",
      description: "Frontend Developer | React & UI",
      profileImage: "https://i.pinimg.com/1200x/76/ba/59/76ba5989c19fd1dcb2efc73368cd91d8.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 1240,
      following: 180,
    },
    {
      id: 2,
      name: "Aman Verma",
      username: "@aman_codes",
      description: "Full Stack Developer | MERN Stack",
      profileImage: "https://i.pinimg.com/736x/3c/2b/ad/3c2badd0b9688bcb810ef699afc3f7c1.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 980,
      following: 210,
    },
    {
      id: 3,
      name: "Sneha Singh",
      username: "@sneha_ui",
      description: "UI/UX Designer | Figma & Web",
      profileImage: "https://i.pinimg.com/1200x/3e/f3/50/3ef350dc86cc82a092463e5d795654b5.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 2150,
      following: 340,
    },
    {
      id: 4,
      name: "Rohit Das",
      username: "@rohit_js",
      description: "JavaScript Learner | React Beginner",
      profileImage: "https://i.pinimg.com/736x/e1/4a/83/e14a8371f954ca9c153ba39cb4af9b87.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 450,
      following: 120,
    },
    {
      id: 5,
      name: "Neha Patel",
      username: "@neha_creates",
      description: "Content Creator | Tech & Design",
      profileImage: "https://i.pinimg.com/736x/db/c5/82/dbc582cb4a5ef9df9fc7e82e283947b2.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 3200,
      following: 410,
    },
    {
      id: 6,
      name: "Arjun Kumar",
      username: "@arjun_dev",
      description: "Backend Developer | Node & SQL",
      profileImage: "https://i.pinimg.com/1200x/62/16/9f/62169fb4f961f71ff689f1d6a215dc6f.jpg",
      backgroundImage: "https://images.unsplash.com/photo-1768862042479-7ed3f209a5da?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      followers: 860,
      following: 190,
    },
  ];

  return (
    <div className="flex flex-wrap">
      {users.map(function(elem){
        return <Card key={elem.id} user={elem.name} username={elem.username} description={elem.description} profileImage={elem.profileImage} backgroundImage={elem.backgroundImage} followers={elem.followers} following={elem.following} />
        
      })}
    </div>
  );
};

export default App;
