import React, { useContext, useEffect, useState } from 'react'
import UserProfileView from '../../components/users/UserProfileView'
import { Alert, Col, Container, Row } from 'react-bootstrap'
import UserContext from '../../context/UserContext'
import { getUser } from '../../services/user.service'
import { toast } from 'react-toastify'
import { useParams } from 'react-router-dom'

const Profile = () => {

  const userContext=useContext(UserContext)

  const {userId}=useParams()

  const [user,setUser]=useState(null)

  useEffect(()=>{
    //console.log("data from url userId"+userId)
    // if(userContext.userData){
    //   getUserDataFromServer()
    // }
    getUserDataFromServer()
  },[])

  const getUserDataFromServer = () => {
    //api call
    console.log(userContext)

        getUser(userId).then(data => {
          console.log(data)
          setUser(data)
        })
        .catch(error => {
          console.log(error)
          setUser(null)
          toast.error("Error in loading user information from server !")
        })

}    

  return (
    <div>
      <Container className='mt-3'>
        <Row>
          <Col md={
            {
              span:8,
              offset:2
            }
          }>
            {(user ? (
              <UserProfileView
                user={
                  // {
                  //   name:"Akhilesh",
                  //   email:"abc@g.com",
                  //   gender:"male",
                  //   about:"I am developer.",
                  //   roles:[{roleId:1, roleName:"Admin"},{roleId:2, roleName:"Normal"}]
                  // }
                  user
                }
              />
            ): <Alert><h1 className='text-center text-uppercase m-2'>User not loaded from server !!</h1></Alert>)
            }

            {/* {userContext.userData.user.userId} */}
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Profile
