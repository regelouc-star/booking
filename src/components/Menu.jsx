import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router';

import React from 'react'

const Menu = () => {
    let navigate = useNavigate()
  return (
    <div>
      <Navbar expand="lg" className bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">TouristSpotsDashboard</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={()=>navigate('/Home')}>Home</Nav.Link>
            <Nav.Link onClick={()=>navigate('/User')}>User</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Booking')}>Booking</Nav.Link>
            <Nav.Link onClick={()=>navigate('/TouristSpots')}>TouristSpots</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Schedule')}>Schedule</Nav.Link>
            <Nav.Link onClick={()=>navigate('/Review')}>Review</Nav.Link> 
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}
export default Menu