import { useState } from 'react'
import Inputs from './components/Inputs'
import Intro from './components/Intro'
import Footer from './components/Footer'



function App() {
  return (
    <>
      <div className='container'>
        <Intro />

        <Inputs/>

      </div>
      <Footer/>

    </>




  )

}

export default App
