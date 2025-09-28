import React, { useState } from 'react'
import Base from '../components/Base'
import { Button, Card, Col, Container, Form, Row, Spinner } from 'react-bootstrap'
import { NavLink } from 'react-router-dom' 
import logo from "../assets/logo.jpg"
import {toast} from "react-toastify"
import { registerUser } from '../services/user.service'

const Registration = () => {

    let [data,setData]=useState({
        name:'',
        email:'',
        password:'',
        confirmPassword:'',
        about:'',
        gender:''
    })

    const [errorData,setErrorData]=useState({
        isError:false,
        errorData:null
    })

    const [loading,setLoading]=useState(false)

    //handle change
    const handleChange=(event,property)=>{
        // console.log(event)
        // console.log(property)
        setData({
            ...data,
            [property]:event.target.value
        })
    }

    //clear data
    const clearData=()=>{
        setData({
            name:'',
            email:'',
            password:'',
            confirmPassword:'',
            about:'',
            gender:''
        })

        setErrorData({
            errorData:null,
            isError:false
        })
    }

    const submitForm=(event)=>{
        event.preventDefault();
        console.log(data)

        //validate client side
        if(data.name===undefined || data.name.trim()===''){
            toast.error("Name is Requied !!!")
            return
        }

        if(data.email===undefined || data.email.trim()===''){
            toast.error("Email is Requied !!!")
            return
        }

        //basics...
        if(data.password===undefined || data.password.trim()===''){
            toast.error("Password is Requied !!!")
            return
        }

        if(data.confirmPassword===undefined || data.confirmPassword.trim()===''){
            toast.error("Confirm Password is Requied !!!")
            return
        }

        if(data.password!==data.confirmPassword){
            toast.error("Password and Confirm Password is not matched !!!")
            return
        }
        
        // all right
        //call api
        setLoading(true)
        registerUser(data)
        .then(userData=>{
            //success handler
            console.log(userData)
            toast.success("User created successfully")
            clearData()
        })
        .catch(error=>{
            //error handler
            console.log(error)
            setErrorData({
                isError:true,
                errorData:error
            })
            toast.error("Error in creating user ! Try again")
        })
        .finally(()=>{
            setLoading(false)
        })
    }

    const registerForm=()=>{
        return(
            <Container>
                <Row>
                    {/* {JSON.stringify(data)} */}
                    <Col sm={{span:8,offset:2}} >
                        <Card className='my-3 border-0 shadow p-4' style={{
                            position:'relative',
                            top:-60
                        }}>
                            <Card.Body>
                            <Container className='text-center mb-3'>
                            <img src={logo} alt="logo" height={80} width={90}/>
                            </Container>
                                <h3 className='text-muted mb-5 text-center text-uppercase'>Store Signup Here</h3>
                                
                                <Container>

                                </Container>
                                
                                <Form noValidate onSubmit={submitForm}>
                                {/* name field */}
                                    <Form.Group className='mb-3' controlId='formName'>
                                        <Form.Label>Enter your name</Form.Label>
                                        <Form.Control 
                                        type='text' 
                                        placeholder='Enter name'
                                        onChange={(event)=>handleChange(event,'name')}
                                        value={data.name}
                                        isInValid={errorData.errorData?.response?.data?.name}
                                        />
                                        <Form.Control.Feedback type='invalid'>{errorData.errorData?.response?.data?.name}</Form.Control.Feedback>
                                    </Form.Group>

                                {/* email field */}
                                    <Form.Group className='mb-3' controlId='formBasicEmail'>
                                        <Form.Label>Email address</Form.Label>
                                        <Form.Control 
                                        type='email' 
                                        placeholder='Enter email'
                                        onChange={(event)=>handleChange(event,'email')}
                                        value={data.email}
                                        isInValid={errorData.errorData?.response?.data?.email}
                                        ></Form.Control>
                                        <Form.Control.Feedback type='invalid'>{errorData.errorData?.response?.data?.email}</Form.Control.Feedback>
                                    </Form.Group>

                                {/* password field */}

                                <Form.Group className='mb-3' controlId='formPassword'>
                                        <Form.Label>Enter new password</Form.Label>
                                        <Form.Control 
                                        type='password' 
                                        placeholder='Enter password'
                                        onChange={(event)=>handleChange(event,'password')}
                                        value={data.password}
                                        isInValid={errorData.errorData?.response?.data?.password}
                                        ></Form.Control>
                                        <Form.Control.Feedback type='invalid'>{errorData.errorData?.response?.data?.password}</Form.Control.Feedback>
                                    </Form.Group>

                                {/* confirm password */}
                                
                                    <Form.Group className='mb-3' controlId='formConfiPassword'>
                                        <Form.Label>Re-Enter password</Form.Label>
                                        <Form.Control 
                                        type='password' 
                                        placeholder='Re-enter password'
                                        onChange={(event)=>handleChange(event,'confirmPassword')}
                                        value={data.confirmPassword}
                                        ></Form.Control>
                                    </Form.Group>

                                {/* radio gender button */}
                                    <Form.Group>
                                    <Form.Label>Select Gender</Form.Label>
                                        <div>
                                        <Form.Check
                                            inline
                                            name='gender'
                                            label="Male"
                                            type={'radio'}
                                            id={"Gender"}
                                            value={'male'}
                                            checked={data.gender==='male'}
                                            onChange={(event)=>handleChange(event,'gender')}
                                        ></Form.Check>
                                        <Form.Check
                                            inline
                                            name='gender'
                                            label="Female"
                                            type={'radio'}
                                            id={"Gender"}
                                            value={'female'}
                                            checked={data.gender==='female'}
                                            onChange={(event)=>handleChange(event,'gender')}
                                        ></Form.Check>
                                        </div>
                                    </Form.Group>

                                {/* comment */}
                                    <Form.Group className='mt-2 mb-3'>
                                    <Form.Label>Write something about yourself</Form.Label>
                                        <Form.Control 
                                        as={'textarea'} 
                                        rows="6" 
                                        placeholder='Write here'
                                        onChange={(event)=>handleChange(event,'about')}
                                        value={data.about}
                                        isInValid={errorData.errorData?.response?.data?.about}
                                        />
                                        <Form.Control.Feedback type='invalid'>{errorData.errorData?.response?.data?.about}</Form.Control.Feedback>
                                    </Form.Group>                      
                                
                                <Container className='text-center'>
                                    <p>Already register ! <NavLink to="/login">Login</NavLink></p>
                                </Container>
                                <Container className='text-center'>
                                    <Button 
                                    type='submit' 
                                    className='text-uppercase' 
                                    variant='success'
                                    disabled={loading}
                                    >

                                        <Spinner 
                                            animation='border'
                                            size='sm'
                                            className='me-2'
                                            hidden={!loading}
                                        />

                                        <span hidden={!loading}>Wait...</span>
                                        <span hidden={loading}>Register</span>

                                    </Button>
                                    <Button className='ms-2 text-uppercase' variant='danger' onClick={clearData}>Reset</Button>

                                </Container>
                            </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        )
    }

  return (
    <Base
        title='Electronic store / Register page'
        description='Fill all the details correctly.'
    >
      {registerForm()}
    </Base>
  )
}

export default Registration
