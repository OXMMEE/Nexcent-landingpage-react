import React from 'react'
import Img0 from '../assets/img/tim-smith.png'
import ClientsLogo01 from '../assets/img/clients/client-01.png'
import ClientsLogo02 from '../assets/img/clients/client-02.png'
import ClientsLogo03 from '../assets/img/clients/client-03.png'
import ClientsLogo04 from '../assets/img/clients/client-04.png'
import ClientsLogo05 from '../assets/img/clients/client-05.png'
import ClientsLogo06 from '../assets/img/clients/client-06.png'
import { HiArrowNarrowRight } from "react-icons/hi";


const ClientsIMG = [ClientsLogo01,
                    ClientsLogo02,
                    ClientsLogo03,
                    ClientsLogo04,
                    ClientsLogo05,
                    ClientsLogo06
                    ]
const Customers = () => {
  return (
    <div className='bg-[#F5F7FA] py-10'>
        <div className='container mx-auto max-w-330 p-10 grid grid-cols-1 md:grid-cols-2'>
            <div>
                <img src={Img0} alt="" />
            </div>
            <div>
                <p className='text-[16px] text-[#717171]'>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>
                <h2 className='text-[20px] text-[#4CAF4F] font-semibold py-4'>Tim Smith</h2>
                <p className='text-[#89939E] text-[16px]'>British Dragon Boat Racing Association</p>
                <ul className='flex flex-col mt-10 items-center md:flex-row md:justify-between'>
                    {ClientsIMG.map((items,index)=>(
                        <li key={index}><img src={items} alt="" /></li>
                    ))}
                    <li><a href="#" className='text-[20px] text-[#4CAF4F] font-semibold flex items-center'>Meet all customers <HiArrowNarrowRight /></a></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Customers