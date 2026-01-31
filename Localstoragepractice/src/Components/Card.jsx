import React from 'react'

const Card = (props) => {
  return (
    <div className='w-[20vw] bg-white flex flex-col items-center gap-2 rounded-lg m-3 hover:scale-105 duration-300'>
        <img className='w-30 p-2 h-30 rounded-full object-cover' src={props.imgUrl} alt="" />
        <h1 className='text-black font-bold text-3xl'>{props.UserName}</h1>
        <h2 className='text-blue-500 font-semibold text-xl underline'>{props.userRole}</h2>
        <p className='text-black font-normal text-md p-2 text-center leading-tight'>{props.userDesc}</p>

        <button className='active:scale-95 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 m-2' onClick={props.deleteEvent}>Remove</button>
    </div>
  )
}

export default Card