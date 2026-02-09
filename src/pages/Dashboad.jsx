import React from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function Dashboad() {
  return (
    <div className='flex bg-gray-100 min-h-screen'>

        <Sidebar/>
        <Topbar/>
        
        
    </div>
  )
}

export default Dashboad