import React from 'react'

const TaskCard = () => {
  return (
    <button className='rounded bg-white px-4 w-[100%] py-2 hover:shadow transition-all duration-300'>
        <div className='flex items-center justify-between'>
            <h1 className=''>Task Title</h1>
            <div className='text-sm text-green-100 bg-green-100'>
                <p>Low</p>
            </div>
        </div>
            <hr className='my-2 '/>
            <p className='text-sm text-zinc-500 text-start'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod nisi aspernatur doloremque a doloribus soluta impedit quasi culpa cupiditate? Nostrum!</p>
    </button>
  )
}

export default TaskCard