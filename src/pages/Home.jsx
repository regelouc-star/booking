














































import { Breadcrumb } from 'react-bootstrap';
import { FaHome, FaUser, FaBook, FaMapMarkerAlt, FaCalendarAlt, FaStar } from 'react-icons/fa';

const Home = () => {
  return (
    <div 
      className='mb-3 mx-3 p-3' 
      style={{
        backgroundImage: 'url(/path-to-your-image.jpg)',
        backgroundSize: 'cover',
        borderRadius: '8px',
        color: 'white'
      }}
    >
      <Breadcrumb>
        <Breadcrumb.Item href="Home">
          <FaHome style={{ marginRight: '5px' }} /> Home
        </Breadcrumb.Item>
        <Breadcrumb.Item href="User">
          <FaUser style={{ marginRight: '5px' }} /> User
        </Breadcrumb.Item>
        <Breadcrumb.Item href="Booking">
          <FaBook style={{ marginRight: '5px' }} /> Booking
        </Breadcrumb.Item>
        <Breadcrumb.Item href="TouristSpots">
          <FaMapMarkerAlt style={{ marginRight: '5px' }} /> TouristSpots
        </Breadcrumb.Item>
        <Breadcrumb.Item href="Schedule">
          <FaCalendarAlt style={{ marginRight: '5px' }} /> Schedule
        </Breadcrumb.Item>
        <Breadcrumb.Item href="Review">
          <FaStar style={{ marginRight: '5px' }} /> Review
        </Breadcrumb.Item>
      </Breadcrumb>
    </div>
  );
};

export default Home;







































// import React from 'react'
// import {Breadcrumb, } from "react-bootstrap";

// const Home = () => {
//   return (
//     <div className='mb-3 mx-3'>
//        <Breadcrumb>
//        <Breadcrumb.Item href = "Home">Home</Breadcrumb.Item>
//        <Breadcrumb.Item href='User'>User</Breadcrumb.Item>
//         <Breadcrumb.Item href='Booking'>Booking</Breadcrumb.Item>
//          <Breadcrumb.Item href='TouristSpots'>TouristSpots</Breadcrumb.Item>
//         <Breadcrumb.Item href='Schedule'>Schedule</Breadcrumb.Item>
//         <Breadcrumb.Item href='Review'>Review</Breadcrumb.Item>
//        </Breadcrumb>    
//        w
//     </div>
//   )
// }

// export default Home