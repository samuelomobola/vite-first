import React from 'react'
export default function Nav() {
  return (
    <nav className=" flex justify-between items-center px-8 py-4 shadow">
      <h1 className="text-xl font-bold text-blue-600">coinbase</h1>
      <ul className='flex gap-6 text-sm'>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Prices</li>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Learn</li>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Individual</li>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Businesses</li>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Developers</li>
        <li className=' hover:text-blue-600 hover:underline hover:cursor-pointer'>Company</li>
      </ul>
      <div className='flex gap-4'>
        <button className='text-sm'>Sign In</button>
        <button className='bg-blue-600 text-white px-4 py-2 rounded text-sm'>Get Started</button>
      </div>
    </nav>
  )
}

