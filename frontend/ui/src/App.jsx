import './App.css'
import Login from './Login'
import { useState } from 'react';

function App() {

  const [name, setName] = useState('Dim');
  const [fade, setFade] = useState(true);
  const [rClick, setRClick] = useState(false);
  const [gClick, setGClick] = useState(false)

  const gAnimation = () => {
    setGClick(!gClick)

    setTimeout(() =>{
      setGClick(false)
    }, 1000)
  }

  const rAnimation = () => {
    setRClick(!rClick)

    setTimeout(() => {
      setRClick(false)
    }, 1000)
  }


  return (
    <div className='bg-red-300 w-screen h-screen flex flex-col'>
      <div className='relative top-[25%]'>
        <Login fade={fade} setFade={setFade} name={name} setName={setName}></Login>
      </div>
      <div className={`${fade ? 'opacity-100' : 'opacity-0'} flex justify-center items-center duration-350 relative ml-2 bottom-[15%] bg-cyan-400 w-[20%] h-12`}>
        <p className='text-lg hover:text-white'>{name}</p></div>

        <div className=' flex flex-col rounded-lg border-2 bg-violet-500 w-[35%] h-[70%] relative bottom-10 left-[30%]'>
          <div className='bg-zinc-300 w-[100] h-[60%] mt-15 mx-8 rounded-lg border-2'></div>
          <div className='bg-blue-200 w-[100] h-36 top-5 mt-5 mx-8 flex items-center justify-center'>
            <button onClick={gAnimation} className={`${gClick ? 'animate-ping w-50 h-50' : ''} cursor-pointer duration-350 hover:border-emerald-300 hover:bg-green-400 border-2 border-solid mx-10 bg-green-500 w-20 h-20 rounded-full`}><p className='text-2xl'>👍</p></button>
            <button onClick={rAnimation} className={`${rClick ? 'animate-ping w-50 h-50' : ''} cursor-pointer duration-350 hover:border-rose-300 hover:bg-red-400 border-2 border-solid bg-red-500 w-20 h-20 rounded-full`}><p className='text-2xl'>👎</p></button>
          </div>
        </div>
    </div>
  )
}

export default App
