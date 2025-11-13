import React from 'react'
import {Routes,Route,Navigate} from 'react-router-dom'
import Dashboard from './routes/Dashboard'
import EquipmentList from './routes/EquipmentList'
import EquipmentForm from './routes/EquipmentForm'
import MaintenanceList from './routes/MaintenanceList'
import RepairList from './routes/RepairList'
import Analytics from './routes/Analytics'
import Locations from './routes/Locations'
import Auth from './routes/Auth'
import Navbar from './components/Navbar'
import RequireAdmin from './components/RequireAdmin'
export default ()=>(
 <div className='min-h-screen bg-gray-50'>
  <Navbar/>
  <main className='p-6'>
    <Routes>
      <Route path='/' element={<Navigate to='/dashboard'/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/equipment' element={<EquipmentList/>}/>
      <Route path='/equipment/new' element={<EquipmentForm/>}/>
      <Route path='/maintenance' element={<MaintenanceList/>}/>
      <Route path='/repair' element={<RepairList/>}/>
      <Route path='/analytics' element={<Analytics/>}/>
      <Route path='/locations' element={<RequireAdmin><Locations/></RequireAdmin>}/>
    </Routes>
  </main>
 </div>
)