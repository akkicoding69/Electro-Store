import React, { useContext } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';
import logo from "./../assets/logo.jpg"
import UserContext from '../context/UserContext';

const CustomNavbar = () => {

  const userContext=useContext(UserContext)
  const doLogout=()=>{
    // userContext.setIsLogin(false)
    // userContext.setUserData(null)
    userContext.logout()
  }

  return (
    <Navbar collapseOnSelect expand="lg" bg='dark' variant='dark' >
      <Container>
        <Navbar.Brand as={NavLink} to="/">
            <img src={logo} alt="logo" height={40} width={40} />
            Electronic Stores
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="justify-content-center flex-grow-1">
            <Nav.Link as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/services">Services</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <NavDropdown title="Categories" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Phones</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Laptops
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Smart tvs</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                More
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>
          <Nav className='ms-auto'>
          {
            (userContext.isLogin)?(
              <>
              ({userContext.isAdminUser  && (
                <>
                  <Nav.Link as={NavLink} to="/admin/home">AdminDashboard</Nav.Link>
                </>
              )})
              <Nav.Link as={NavLink} to="/cart">Cart</Nav.Link>
              <Nav.Link as={NavLink} to={`/users/profile/${userContext.userData.user.userId}`}>{userContext.userData.user.email}</Nav.Link>
              <Nav.Link as={NavLink} to="/users/orders">Orders</Nav.Link>
              <Nav.Link onClick={doLogout}>Logout</Nav.Link>
              </>
            ) : (
              <>
              <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
              <Nav.Link as={NavLink} to="/register">Sign up</Nav.Link>
              </>
            )
          }
                      
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default CustomNavbar
