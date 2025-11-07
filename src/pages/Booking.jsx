import React from 'react'
import {Breadcrumb, } from "react-bootstrap";

const Booking = () => {
  return (
     <div className='mb-3 mx-3'>
       <Breadcrumb>
       <Breadcrumb.Item href = "Home">Home</Breadcrumb.Item>
       <Breadcrumb.Item Active>Booking</Breadcrumb.Item>
        
       </Breadcrumb>    
    </div>
  )
}

export default Booking