import React from 'react'

const TaskList = () => {
    return (
        <div id='taskList' className='flex items-center overflow-x-auto justify-start flex-nowrap gap-5 h-[55%] w-full mt-10 py-5'>
            <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm py-1 px-5 rounded'>High</h3>
                    <h4 className='text-sm'>15 Dec</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a YT video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id modi est vitae dignissimos ullam molestiae?</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm py-1 px-5 rounded'>High</h3>
                    <h4 className='text-sm'>15 Dec</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a YT video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id modi est vitae dignissimos ullam molestiae?</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm py-1 px-5 rounded'>High</h3>
                    <h4 className='text-sm'>15 Dec</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a YT video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id modi est vitae dignissimos ullam molestiae?</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm py-1 px-5 rounded'>High</h3>
                    <h4 className='text-sm'>15 Dec</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a YT video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id modi est vitae dignissimos ullam molestiae?</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5 bg-purple -400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm py-1 px-5 rounded'>High</h3>
                    <h4 className='text-sm'>15 Dec</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a YT video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id modi est vitae dignissimos ullam molestiae?</p>
            </div>
        </div>
    )
}

export default TaskList