import React from 'react'

const Navbar = () => {
  return (
    <div className='h-8 w-full flex justify-between items-center p-8 '>
      <div className='uppercase flex justify-center items-center text-white rounded-full p-2 bg-black h-8 w-40'>
        <h3>target audience</h3>
      </div>
      <div className='uppercase flex justify-center items-center h-fit w-fit bg-red-100 rounded-2xl p-1'>
        <h4>digital banking platform</h4>
      </div>
    </div>
  )
}

export default Navbar