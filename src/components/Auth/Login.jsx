import React, { useState } from 'react'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(email, password);

        setEmail("")
        setPassword("")
    }

    return (
        <div className='flex justify-center items-center h-screen w-screen'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl'>
                <form 
                    onSubmit={(e) => {
                        handleSubmit(e)
                        console.log("email is: ", email);
                        console.log("password is: ", password);
                        
                    }} 
                    className='flex flex-col items-center justify-center gap-2'
                >
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);                   
                        }}
                        required
                        className='bg-transparent border-2 m-3 border-emerald-600 rounded-full py-3 px-5 text-xl text-white placeholder:text-gray-500' 
                        type="email" 
                        placeholder='Enter Your Email...' 
                        autoComplete='off' 
                    />
                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}
                        required
                        className='bg-transparent border-2 m-3 border-emerald-600 rounded-full py-3 px-5 text-xl text-white placeholder:text-gray-500' 
                        type="password" placeholder='Enter Your Password...' 
                        autoComplete='off' />
                    <button className='m-3 border-none bg-emerald-600 rounded-full py-3 px-5 text-xl'>Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login    