import React from 'react'
import ClientsLogo01 from '../assets/img/clients/client-01.png'
import ClientsLogo02 from '../assets/img/clients/client-02.png'
import ClientsLogo03 from '../assets/img/clients/client-03.png'
import ClientsLogo04 from '../assets/img/clients/client-04.png'
import ClientsLogo05 from '../assets/img/clients/client-05.png'
import ClientsLogo06 from '../assets/img/clients/client-06.png'
import ClientsLogo07 from '../assets/img/clients/client-07.png'

const ClientsIMG = [ClientsLogo01,
                    ClientsLogo02,
                    ClientsLogo03,
                    ClientsLogo04,
                    ClientsLogo05,
                    ClientsLogo06,
                    ClientsLogo07
                    ]

const Clients = () => {
  return (
    <div className='container mx-auto max-w-330 py-10 text-center'>
        <div>
            <h1 className='text-[36px] text-[#4D4D4D] font-semibold'>Our Clients</h1>
            <p className='text-[#717171]'>We have been working with some Fortune 500+ clients</p>
        </div>
        <ul className='flex flex-col my-10 items-center md:flex-row md:justify-between'>
                {ClientsIMG.map((clients , index)=>(
                    <li key={index}><img src={clients} alt="" /></li>
                ))}
        </ul>
    </div>
  )
}

export default Clients