import React from 'react'

function Topbar() {
  return (
    <div className='w-full h-10 bg-slate-400'>
        <div className='w-full flex'>
            <input type="text" placeholder='Enter Here' className='w-full h-10 px-4'/>
            <div>
                <button className='w-40 flex justify-center'>Admin</button>
            </div>
        </div>
    </div>
  )
}

export default Topbar