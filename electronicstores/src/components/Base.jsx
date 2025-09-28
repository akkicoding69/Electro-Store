import React from 'react'
import {Button, Container, NavLink} from 'react-bootstrap'
import Footer from './Footer' 

const Base = ({title="Page Title",
  description="Welcome to dynamic store",
  buttonEnabled=false,
  buttonText="Shop Now",
  buttonType="primary",
  children,
  buttonLink="/"
}) => {

  let styleContaniner={
          height:"200px"
  }
  
  return (
    <>
      <Container fluid className='bg-dark p-5 text-white text-center d-flex justify-content-center align-items-center' style={styleContaniner}>
        <div>
        <h3 className='text-center'>{title}</h3>
        <p className='text-center'>{description && description}</p>
        {buttonEnabled && <Button as={NavLink} to={buttonLink} variant={buttonType}>{buttonText}</Button>}
        </div>       
      </Container>
      {children}
      <Footer></Footer>
    </>
  )
}
// {/* <a as={NavLink} to={buttonLink} className={`btn btn-${buttonType}`}>{buttonText}</a> */}
export default Base
