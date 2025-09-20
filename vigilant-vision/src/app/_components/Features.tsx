'use client'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  useEffect(() => {
    gsap.fromTo(
      '.feature-item',
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        scrollTrigger: {
          trigger: '.feature-item',
          start: 'top bottom-=100',
          end: 'bottom center',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div className='lg:mt-20 grid lg:grid-cols-3 md:grid-cols-2 flex-col items-center justify-center gap-5'>
      <div className="feature-item opacity-0 hover:bg-black cursor-pointer flex items-center justify-center flex-col bg-zinc-950 h-auto w-auto border-[1px] border-zinc-700 rounded-xl p-5">
        <Image alt="weapon" className='rounded-lg h-auto w-auto' src="/face.jpg" height={100} width={100}/>
        <center className='p-5'>
          <h1 className='font-bold text-xl'>Face Detection</h1>
          <p>
          Recognizes and tracks faces in the surveillance feed, useful for identification, monitoring, and access control purposes.
          </p>
        </center>
      </div>
      <div className="feature-item opacity-0 hover:bg-black cursor-pointer flex items-center justify-center flex-col bg-zinc-950 h-auto w-auto border-[1px] border-zinc-700 rounded-xl p-5">
        <Image alt="weapon" className='rounded-lg h-auto w-auto' src="/weapon.jpg" height={100} width={100}/>
        <center className='p-5'>
          <h1 className='font-bold text-xl'>Weapon Detection</h1>
          <p>
          Recognizes and tracks faces in the surveillance feed, useful for identification, monitoring, and access control purposes.
          </p>
        </center>
      </div>
      <div className="feature-item opacity-0 hover:bg-black cursor-pointer flex items-center justify-center flex-col bg-zinc-950 h-auto w-auto border-[1px] border-zinc-700 rounded-xl p-5">
        <Image alt="weapon" className='rounded-lg h-auto w-auto' src="/accident.jpg" height={100} width={100}/>
        <center className='p-5'>
          <h1 className='font-bold text-xl'>Accident Detection</h1>
          <p>
          Detects abnormal events or accidents, alerting users to unusual or potentially dangerous situations for immediate response.</p>
        </center>
      </div>
    </div>
  )
}

export default Features
