
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './components/Landing.jsx'
import App from './App.jsx'
import "./index.css"

createRoot(document.getElementById('root')).render(

  <BrowserRouter>

    <Routes>

      <Route path='/' element={<App />} ></Route>
      <Route path='/landing' element={<Landing />}></Route>

    </Routes>

  </BrowserRouter>


)
