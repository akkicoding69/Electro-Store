import React, { useContext } from 'react'
import { Navigate, NavLink, Outlet } from 'react-router-dom'
import {Container ,Row,Col,Card,Button} from "react-bootstrap"
//import UserContext from "../../context/user.context"
import {isLoggedIn} from "../../auth/HelperAuth"

const Dashboard = () => {

  //const userContext=useContext(UserContext);

  //private dashboard view

  const dashboardView=()=>{
    return(
      <div>
        {/* <h1>user dashboard</h1> */}

        {/* nested */}
        <Outlet/>
      </div>
    )
  }

  //not logged in view

  const notLoggedInView=()=>{
    return(
      <Container>
        <Row>
          <Col md={{
            span:8,
            offset:2
          }}>
            <Card className='border-0 shadow mt-3'>
              <Card.Body className='text-center'>
                <h3>You are not Logged In !!!</h3>
                <p>Please do login to view the page.</p>
                <Button as={NavLink} to="/login" variant='success'>Login Now</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    )
  }

  return (
    // (userContext.isLogin) ? dashboardView() : <Navigate to="/login" />
    (isLoggedIn()) ? dashboardView() : <Navigate to="/login" />

  )
}

export default Dashboard
