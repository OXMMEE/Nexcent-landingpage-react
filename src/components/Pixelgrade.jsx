import React from 'react'
import Img01 from '../assets/img/img-01.png'

const Pixelgrade = () => {
  return (
    <div className='py-10'>
        <div className='container mx-auto max-w-330 grid grid-cols-1 p-10 md:grid-cols-2 md:p-0'>
            <div>
                <img src={Img01} alt="" />
            </div>
            <div className='mt-10'>
                <h3 className='text-[36px] text-[#4D4D4D] font-semibold leading-10'>The unseen of spending three <br /> years at Pixelgrade</h3>
                <p className='text-[14px] text-[#717171] mt-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                <a className='bg-[#4CAF4F] inline-flex justify-center items-center px-8 py-4 mt-10 text-white rounded-md ' href="#">Learn More</a>
            </div>
        </div>
    </div>
  )
}

export default Pixelgrade