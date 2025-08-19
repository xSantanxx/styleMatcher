import './Login.css'
import './App'
import { useState } from 'react'


function Login({name,setName, fade, setFade}){

    const hideInput = () => {
        setFade(!fade);
    }


    return(
        <div className={`${fade ? "opacity-0 invisible" : ""} transition-all hover:border-violet-500 rounded-2xl relative left-[35%] top-[25%] bg-fuchsia-300/50 w-[50%] h-55 border-2 border-solid`}>
            <div className='rounded-t-lg w-full bg-cyan-500 h-1/3 flex justify-center items-center'>
                <div><p className='text-xl'>Login</p></div>
            </div>
            <div className='bg-yellow-500 w-full h-2/3 rounded-b-lg flex flex-col pl-2'>
            <label className='flex my-2' htmlFor="">Username</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder='name' className='h-8 w-1/2 rounded-lg border-2' type="text" />
            <button onClick={hideInput} className='hover:bg-green-400 duration-350 cursor-pointer bg-green-500 p-2 rounded-full relative top-5 left-[35%] border-2 w-24'>Add Name</button>
            </div>
        </div>
    )
}

export default Login