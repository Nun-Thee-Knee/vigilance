'use client'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { gsap } from 'gsap'

const Landing = () => {
  useEffect(() => {
    gsap.fromTo(
      '#vigilant',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    );
    gsap.fromTo(
      '#mainImage',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, delay: 0.2 }
    );
    gsap.fromTo(
      '#vision',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, delay: 0.4 }
    );
  }, []);

  return (
    <div className='h-auto flex flex-col items-center justify-center gap-10 p-5 lg:flex-row'>
      <div className="flex flex-col items-center gap-10 lg:flex-row">
        <div id="vigilant" className="opacity-0 font-bold text-8xl text-cyan-500">
          Vigilant
        </div>
        <Image
          id="mainImage"
          unoptimized
          className='opacity-0 border-[2px] border-cyan-600 rounded-full lg:order-none order-last'
          src="/main.gif"
          height={600}
          width={600}
          alt='main'
        />
        <div id="vision" className="opacity-0 font-bold text-8xl text-cyan-300">
          Vision
        </div>
      </div>
    </div>
  )
}

export default Landing
