import React from 'react'
import Base from '../components/Base'
import {Button} from "react-bootstrap"
import { toast } from 'react-toastify'
import axios from "axios"

function Index() {

function showSuccessToast(){
  toast.success("This is success message")
  toast.error("This is error")
  toast.warning("This is warning")
}

const getDataFromServer=()=>{
  toast.info("Getting data from server.")

  axios
  .get("https://jsonplaceholder.typicode.com/posts")
  .then((data)=>{
    console.log(data)
    toast.success("Request Done!!!")
  })
  .catch((error)=>{
    console.log(error)
    toast.error("Something went wrong...")
  })
}

  return (
      <Base
      title='Shop what you need'
      description='Welcome to Trending Store, We provide best items as you need.'
      buttonEnabled={true}
      buttonType='primary'
      buttonText='Shop now !!!!'
      >
        <h1>Working on home page</h1>
        <Button variant='success' onClick={showSuccessToast}>Tostify Success</Button>
        <Button variant='primary' onClick={getDataFromServer}>Get data from fake Api</Button>
      </Base>
  )
}

export default Index
