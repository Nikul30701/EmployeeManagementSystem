import React from 'react'

const Header = () => {
    return (
        <div className='flex justify-between items-end'>
            <h1 className='text-2xl font-bold'>Header <br /> <span className='text-3xl font-semibold'>Nikul 👋</span></h1>
            <button className='bg-red-500 text-white px-5 py-2 font-medium rounded'>Logout</button>
        </div>
    )
}

export default Header