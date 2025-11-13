import React from 'react'
import {Link} from 'react-router-dom'
export default ()=>(
<nav className='bg-white shadow'><div className='max-w-6xl mx-auto px-4 flex justify-between h-16 items-center'>
 <div className='flex space-x-4'>
  <div className='text-blue-600 font-bold'>CoordPro</div>
  <Link to='/dashboard'>Dashboard</Link>
  <Link to='/equipment'>Equipment</Link>
  <Link to='/maintenance'>Maintenance</Link>
  <Link to='/repair'>Repair</Link>
  <Link to='/analytics'>Analytics</Link>
  <Link to='/locations'>Locations</Link>
 </div>
 <Link to='/login' className='text-blue-600'>Login</Link>
</div></nav>)