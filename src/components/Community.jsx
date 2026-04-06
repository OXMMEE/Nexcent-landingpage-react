import React from 'react'
import Icon01 from '../assets/img/icon-01.png'
import Icon02 from '../assets/img/icon-02.png'
import Icon03 from '../assets/img/icon-03.png'

const Community = () => {
  return (
    <div className='container mx-auto max-w-330 text-center'>
        <h2 className='text-[36px] text-[#4D4D4D] font-semibold'>Manage your entire community <br /> in a single system</h2>
        <p className='text-[16px] text-[#717171] mb-4'>Who is Nextcent suitable for?</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-25 m-10 md:m-0'>
          <div className='shadow-lg p-10 rounded-lg'>
              <img className='mx-auto' src={Icon01} alt="" />
              <h3 className='text-[28px] text-[#4D4D4D] font-bold my-4'>Membership <br /> Organisations</h3>
              <p className='text-[14px] text-[#717171]'>Our membership management software provides full automation of membership renewals and payments</p>
          </div>
          <div className='shadow-lg p-10 rounded-lg'>
              <img className='mx-auto' src={Icon02} alt="" />
              <h3 className='text-[28px] text-[#4D4D4D] font-bold my-4'>National <br /> Associations</h3>
              <p className='text-[14px] text-[#717171]' >Our membership management software provides full automation of membership renewals and payments</p>
          </div>
          <div className='shadow-lg p-10 rounded-lg'>
              <img className='mx-auto' src={Icon03} alt="" />
              <h3 className='text-[28px] text-[#4D4D4D] font-bold my-4'>Clubs And <br /> Groups</h3>
              <p className='text-[14px] text-[#717171]' >Our membership management software provides full automation of membership renewals and payments</p>
          </div>
        </div>
    </div>
  )
}

export default Community