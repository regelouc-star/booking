import React from 'react'
import {Breadcrumb, } from "react-bootstrap";

const Review = () => {
  return (
     <div className='mb-3 mx-3'>
           <Breadcrumb>
           <Breadcrumb.Item href = "Home">Home</Breadcrumb.Item>
           <Breadcrumb.Item Active>Review</Breadcrumb.Item>
            
           </Breadcrumb>    
        </div>
  )
}

export default Review