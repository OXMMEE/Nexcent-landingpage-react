import React from 'react'
import Icon04 from '../assets/img/icon-04.png'
import Icon05 from '../assets/img/icon-05.png'
import Icon06 from '../assets/img/icon-06.png'
import Icon07 from '../assets/img/icon-07.png'

const Status = () => {
  return (
    <div className='bg-[#F5F7FA] py-10 px-10 md:px-0'>
        <div className='container mx-auto max-w-330 items-center grid grid-cols-1 md:grid-cols-2'>
            <div className='py-10 md:py-0'>
                <h3 className='text-[36px] text-[#4D4D4D] font-semibold leading-10'>Helping a local <br /> <span className='text-[#4CAF4F]'>business reinvent itself</span></h3>
                <p className='text-[16px] pt-3'>We reached here with our hard work and dedication</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div className='flex items-center py-5'>
                  <div>
                    <img src={Icon04} alt="" />
                  </div>
                  <div className='mx-5'>
                    <h2 className='text-[28px] text-[#4D4D4D] font-bold'>2,245,341</h2>
                    <p className='text-[16px] text-[#717171]'>Members</p>
                  </div>
                </div>

                <div className='flex items-center py-5'>
                  <div>
                    <img src={Icon05} alt="" />
                  </div>
                  <div className='mx-5'>
                    <h2 className='text-[28px] text-[#4D4D4D] font-bold'>46,328</h2>
                    <p className='text-[16px] text-[#717171]'>Clubs</p>
                  </div>
                </div>

                <div className='flex items-center py-5'>
                  <div>
                    <img src={Icon06} alt="" />
                  </div>
                  <div className='mx-5'>
                    <h2 className='text-[28px] text-[#4D4D4D] font-bold'>828,867</h2>
                    <p className='text-[16px] text-[#717171]'>Event Bookings</p>
                  </div>
                </div>

                <div className='flex items-center py-5'>
                  <div>
                    <img src={Icon07} alt="" />
                  </div>
                  <div className='mx-5'>
                    <h2 className='text-[28px] text-[#4D4D4D] font-bold'>1,926,436</h2>
                    <p className='text-[16px] text-[#717171]'>Payments</p>
                  </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Status