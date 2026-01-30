import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const Leftpart = () => {
  return (
    <div className='w-2/6 h-[400PX]'>
        <div className='flex flex-col justify-between p-4 h-full'>
            <div>
                <h2 className='text-2xl font-bold'>Prospective <br />Customer <br /> segmentation</h2>
                <p className='h-full w-50 text-sm'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt suscipit reiciendis eos, est hic iure.</p>
            </div>
            <div className=''>
                <ArrowUpRight />
            </div>
        </div>
    </div>
  )
}

export default Leftpart