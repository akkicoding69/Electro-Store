import { Alert, Button, Card, Col, Container, Form, Row, Spinner } from "react-bootstrap"
import {NavLink, useNavigate} from "react-router-dom"
import Base from "../components/Base"
import logo from "../assets/logo.jpg"
import { useContext, useState } from "react"
import { toast } from "react-toastify"
import { loginUser } from "../services/user.service"
import UserContext from "../context/UserContext"

const Login=()=>{

    const redirect=useNavigate()
    const userContext=useContext(UserContext)

    let [data,setData]=useState({
        email:'',
        password:''
    })

    let [error,setError]=useState({
        errorData:null,
        isError:false
    })

    let [loading,setLoading]=useState(false)

    const handleChange=(event,property)=>{
        setData({
            ...data,
            [property]:event.target.value
        })
    }

    const handleReset=()=>{
        setData({
            email:'',
            password:''
        })

        setError({
            errorData:null,
            isError:false
        })

        setLoading(false)
    }

    const submitForm=(event)=>{
        event.preventDefault();
        console.log(data)
        if(data.email===undefined || data.email.trim()===''){
            toast.error("Email required !!!")
            return
        }
        if(data.password===undefined || data.password.trim()===''){
            toast.error("Password required !!!")
            return
    }

    //login api

    setLoading(true)
    loginUser(data)
    .then((data)=>{
        console.log(data)
        toast.success("Logged In")
        setError({
            errorData:error,
            isError:false
        })

        //redirect to dashboard
        //1. normal : to normal user ke dashboard per le jana hai

        //home dashboard page
        // /users/home

        // userContext.setIsLogin(true)
        // userContext.setUserData(data)

        userContext.login(data)

        redirect("/users/home")

        //2. admin : to admin user ke dashboard per le jana hai

    })
    .catch((error)=>{
        console.log(error)
        toast.error(error.response.data.message)
        setError({
            errorData:error,
            isError:true
        })
    })
    .finally(()=>{
        setLoading(false)
    })
}




    const loginForm=()=>{
        return(
            <Container>
           
                <Row>
                    <Col md={{
                        span:8,
                        offset:2
                        }}>

                        <Card className="my-3 border-0 shadow" style={{
                            position:"relative",
                            top:-60
                        }}>
                            <Card.Body>
                            {/* {JSON.stringify(userContext)} */}
                            <Container className='text-center mb-3'>
                            <img src={logo} alt="logo" height={80} width={90}/>
                            </Container>
                                <h3 className='text-muted mb-5 text-center text-uppercase'>Store Login Here</h3>

                                <Alert className="mt-3" onClose={()=>setError({
                                    isError:false,
                                    errorData:null
                                })} dismissible variant="danger" show={error.isError}>
                                <Alert.Heading>Hey there,</Alert.Heading>                                
                                    <p>{error.errorData?.response?.data?.message}</p>
                                </Alert>

                            {/* email login field */}
                            <Form noValidate onSubmit={submitForm}>
                                <Form.Group>
                                    <Form.Label>Enter Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter here"
                                        onChange={(event)=>handleChange(event,'email')}
                                        value={data.email}
                                    />
                                </Form.Group>

                            {/* password login field */}
                                <Form.Group>
                                    <Form.Label>Enter password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter here"
                                        onChange={(event)=>handleChange(event,'password')}
                                        value={data.password}
                                    />
                                </Form.Group>

                            <Container className="text-center">
                                <p>Forget password <NavLink to="/forget">Click here</NavLink></p>
                                <p>If not register <NavLink to="/register">Click here</NavLink></p>
                            </Container>

                            <Container className="text-center">
                                <Button type="submit" className="" variant="success" disabled={loading}>
                                <Spinner 
                                    animation="border"
                                    size="sm"
                                    hidden={!loading}
                                    className={'me-2'}
                                />
                                <span hidden={!loading}>Please wait...</span>
                                <span hidden={loading}>Login</span>
                                
                                </Button>
                                <Button onClick={handleReset} className="ms-2" variant="danger">Reset</Button>
                            </Container>
                        </Form>
                            </Card.Body>
                        </Card>

                    </Col>
                </Row>
            </Container>
        )
    }

    return(
        <Base 
            title="Electronic Store / Login page"
            description="Login after you register."
        >
            {loginForm()}
        </Base>
    )
}

export default Login