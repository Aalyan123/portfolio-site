import React from 'react'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'

const App = () => {
  return (
    <div className='bg-black text-zinc-100 p-4'>
     <Navbar/>
     <div className=''>
      <Homepage/>
     </div>
    </div>
  )
}

export default App