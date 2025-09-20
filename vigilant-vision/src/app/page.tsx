import React from 'react'
import Landing from './_components/Landing'
import Description from './_components/Description'
import Features from './_components/Features'
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { getServerAuthSession } from '~/server/auth';
import { redirect } from 'next/navigation';

const Home = async() => {
  const session = await getServerAuthSession()
  return (
    <>
    {!session?<div className='px-5 py-20 h-auto items-center justify-center flex flex-col'>
      <div className='w-full flex justify-end items-end'>
        <a href="/api/auth/signin" className="bg-slate-800 rounded-md font-bold hover:bg-slate-950 cursor-pointer p-3 mt-[-100px]">
          Sign Up
        </a>
      </div>
      <Landing/>
      <center>
      <h1 className='text-7xl font-bold text-zinc-700 p-5 mt-10 lg:mb-[-50px]'>We got you covered...</h1>
      </center>
      <Description/>
      <center>
      <h1 className='text-7xl font-bold p-5 lg:mt-[-60px] lg:mb-[-50px]'>Features</h1>
      </center>
      <Features/>
      <div className='w-full p-5 mt-10 flex items-center justify-center mb-[-50px] gap-10'>
        <a href="https://github.com/pahalsrivastava"><Github className='cursor-pointer text-zinc-700 hover:text-zinc-950'/></a>
        <a href="https://www.linkedin.com/in/mimansa-sahay-294922221/"><Linkedin  className='cursor-pointer text-zinc-700 hover:text-zinc-950'/></a>
        <a href="https://www.instagram.com/prabhkiran.04/"><Instagram  className='cursor-pointer text-zinc-700 hover:text-zinc-950'/></a>
        <a href="https://x.com/NunTheeKnee"><Twitter  className='cursor-pointer text-zinc-700 hover:text-zinc-950'/></a>
      </div>
    </div>:
    redirect("/"+session.user.id)
    }
    </>
  )
}

export default Home