import React from 'react'

import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Buycourse from './Pages/Buycourse'
const App = () => {
  return (
    <>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/course/buy' element={<Buycourse/>}/>


</Routes>
    </>
  )
}

export default App