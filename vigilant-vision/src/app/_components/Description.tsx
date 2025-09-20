'use client'
import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const Description = () => {
  useEffect(() => {
    gsap.fromTo(
      '#description1',
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        scrollTrigger: {
          trigger: '#description1',
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo(
      '#description2',
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        delay: 0.2,
        scrollTrigger: {
          trigger: '#description2',
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div className='flex items-start justify-start gap-5 lg:p-20'>
      <div id="description1" className='text-lg opacity-0 text-cyan-400'>
        <center>
          Our web application leverages real-time streaming capabilities to monitor surveillance feeds, integrating advanced machine learning algorithms to enhance security and safety. With features like weapon detection, face detection, and accident detection, the app continuously analyzes video streams to identify potential threats or emergencies. This proactive approach ensures users receive immediate alerts, empowering them to take swift action in critical situations.
        </center>
      </div>
      <div id="description2" className='text-lg opacity-0 text-cyan-400'>
        <center>
          By employing state-of-the-art ML models, the app not only enhances traditional surveillance systems but also provides a smarter, more responsive solution for monitoring environments. Users can customize alert settings and receive notifications on their devices, ensuring they stay informed about any detected incidents. With a focus on user-friendly design and reliability, this web app aims to transform how individuals and organizations manage their security needs.
        </center>
      </div>
    </div>
  )
}

export default Description
