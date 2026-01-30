import React from 'react'

const Card = (props) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-2 w-[300px] m-5 flex flex-col items-center">
      <img className='w-full bg-red-500 h-[100px] object-cover ' src={props.backgroundImage} alt="Background" />
      <img className='w-15 h-15 rounded-full border-4 border-black -mt-2 object-cover' src={props.profileImage} alt="Profile" />
      <h1 className="text-lg font-bold mt-2">{props.user}</h1>
      <h4 className="text-sm text-gray-500">{props.username}</h4>
      <p className="text-sm text-gray-600 mt-2 text-center w-full">{props.description}</p>
      <div className='h-[1px] w-[100px] mt-4 bg-black'></div>

      <div className='w-[250px] h-[80px] flex items-center justify-between'>
        <div className='flex flex-col items-center'>
            <h2>37</h2>
            <p>Media</p>
        </div>
        <div className='flex flex-col items-center'>
            <h2>{props.followers}</h2>
            <p>Followers</p>
        </div>
        <div className='flex flex-col items-center'>
            <h2>{props.following}</h2>
            <p>Following</p>
        </div>
      </div>
    </div>
  )
}

export default Card