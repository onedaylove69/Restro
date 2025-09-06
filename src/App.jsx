
import React from 'react'
import Header from './components/Header'
import Body from './components/Body'
import About from './components/About'
import { Outlet } from 'react-router-dom'

/***
*Header
-Logo
-Nav Items
  
*Body
-Search
-RestaurantContainer
  -RestaurantCard

*Footer
-Copyright
-Address
-Contact

*/

function App() {
  return (
    <div className='app'>
      <Header />
      <Outlet />
    </div>
  )
}

export default App