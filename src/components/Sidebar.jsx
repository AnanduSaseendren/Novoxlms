import React from 'react'

function Sidebar() {
  return (
    <aside className='w-64 bg-white border-r h-screen flex flex-col'>
        <div className='p-6 font-bold text-xl text bg-indigo-600'>MINI LMS
            <p className='text-sm text-gray-400'>Admin Portal</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
        {["Dashboard", "Courses", "Students", "Reports"].map(item => (
          <button
            key={item}
            className="w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-50 text-gray-600"
          >
            {item}
          </button>
        ))}
      </nav>

      <div className='p-4'>
        <button className='w-full py-2 rounded-lg'>Settings</button>
        <button className='w-full bg-indigo-600 text-white py-2 rounded-lg'>LOGOUT</button>
      </div>

    </aside>
  )
}

export default Sidebar