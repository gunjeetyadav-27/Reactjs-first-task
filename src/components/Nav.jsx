import React from 'react'

const Nav = () => {
  return (
    <div className="nav">

     <div className="left-nav">

      <h3>Horizon Courts</h3>

     </div>

     <div className="center-nav">
      
        <a>About us</a>
        <a>Services</a>
        <a>Coaches</a>
        <a>Events</a>
        <a>Contacts</a>
   
     </div>

     <div className="right-nav">
      <button>Book Now <i class="ri-arrow-right-up-long-line"></i></button>
     </div>


      
    </div>
  )
}

export default Nav
