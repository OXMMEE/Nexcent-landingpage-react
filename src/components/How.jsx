import React from 'react'
import Img02 from '../assets/img/img-02.png'

const How = () => {
  return (
    <div className='py-10'>
            <div className='container mx-auto max-w-330 grid grid-cols-1 p-10 md:grid-cols-2 md:p-0'>
                <div>
                    <img src={Img02} alt="" />
                </div>
                <div className='mt-10'>
                    <h3 className='text-[36px] text-[#4D4D4D] font-semibold leading-10'>How to design your site footer like <br /> we did</h3>
                    <p className='text-[14px] text-[#717171] mt-4'>Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
                    <a className='bg-[#4CAF4F] inline-flex justify-center items-center px-8 py-4 mt-10 text-white rounded-md ' href="#">Learn More</a>
                </div>
            </div>
        </div>
  )
}

export default How