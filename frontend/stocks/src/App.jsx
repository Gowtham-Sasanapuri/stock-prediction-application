import React from 'react'
import {BrowserRouter as Br,Routes,Route} from "react-router-dom"
import Home from './components/home'
import Main from './components/Mainpage'



function App() {
  return (
    <Br>
    <Routes>
      <Route path='/' element = {<Home></Home>}></Route>
      <Route path='/MainPage' element = {<Main></Main>}></Route>
    </Routes>
    </Br>
  )
}

export default App
