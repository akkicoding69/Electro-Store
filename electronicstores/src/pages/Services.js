import React from 'react'
import Base from '../components/Base'

function Services() {
  return (
    <Base
    title='Services we provide'
    description='In this page we will discuss about the services that we provide.'
    buttonEnabled={true}
    buttonLink="/"
    buttonType='success'
    buttonText='Home'
    >
      <h1>Service page</h1>
    </Base>
  )
}

export default Services
