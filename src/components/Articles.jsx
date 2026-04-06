import React from 'react'
import Img01 from '../assets/img/article-01.png'
import Img02 from '../assets/img/article-02.png'
import Img03 from '../assets/img/article-03.png'
import { HiArrowNarrowRight } from "react-icons/hi";

const Articles = () => {
  return (
    <div className='py-10 text-center'>
        <div className='container mx-auto max-w-330'>
            <h2 className='text-[36px] text-[#4D4D4D] font-semibold'>Caring is the new marketing</h2>
            <p className='text-[16px] text-[#717171]'>The Nexcent blog is the best place to read about the latest membership insights,<br /> trends and more. See who's joining the community, read about how our community <br /> are increasing their membership income and lot's more.​</p>

            <div className='mt-10'>
                <div className='grid grid-cols-1 px-10 md:px-0 md:grid-cols-3 gap-10'>
                    <div className='relative'>
                        <img className='rounded-xl' src={Img01} alt="" />
                        <div className='absolute p-3 bg-[#F5F7FA] bottom-12.5 left-[50%] translate-x-[-50%] w-full max-w-82.5 rounded-xl shadow-xl'>
                            <p className='text-[20px] text-[#717171] font-semibold'>Creating Streamlined Safeguarding Processes with OneRen</p>
                            <a href="#" className='text-[20px] text-[#4CAF4F] font-semibold flex items-center justify-center my-3'>Readmore <HiArrowNarrowRight /></a>
                        </div>
                    </div>

                    <div className='relative'>
                        <img className='rounded-xl' src={Img02} alt="" />
                        <div className='absolute p-3 bg-[#F5F7FA] bottom-12.5 left-[50%] translate-x-[-50%] w-full max-w-82.5 rounded-xl shadow-xl'>
                            <p className='text-[20px] text-[#717171] font-semibold'>What are your safeguarding responsibilities and how can you manage them?</p>
                            <a href="#" className='text-[20px] text-[#4CAF4F] font-semibold flex items-center justify-center my-3'>Readmore <HiArrowNarrowRight /></a>
                        </div>
                    </div>

                    <div className='relative'>
                        <img className='rounded-xl' src={Img03} alt="" />
                        <div className='absolute p-3 bg-[#F5F7FA] bottom-12.5 left-[50%] translate-x-[-50%] w-full max-w-82.5 rounded-xl shadow-xl'>
                            <p className='text-[20px] text-[#717171] font-semibold'>Revamping the Membership Model with Triathlon Australia</p>
                            <a href="#" className='text-[20px] text-[#4CAF4F] font-semibold flex items-center justify-center my-3'>Readmore <HiArrowNarrowRight /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Articles