'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { api } from '~/trpc/react'
import Registration from '../_components/Registration'
import Image from 'next/image'
import Main from '../_components/Main'
const Dashboard = () => {
    const path = usePathname();
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  const id = path?.substring(1) as string
  const { data: userData, isLoading } = api.user.getUser.useQuery({ id });
    return (
    <div className='flex items-center justify-center h-[100vh]'>
        {isLoading?
        <Image src="/loading.gif" height={500} width={500} alt="Loading"/>
        :<div className='mt-10'>{userData?.address === "nil"?<Registration id={id}/>:<Main/>}</div>}
    </div>
  )
}

export default Dashboard