import React from 'react'
import { Outlet } from 'react-router-dom'

const AdminHome = () => {
  return (
    <div>
      <h1>this is admin home</h1>
      <Outlet/>
    </div>
  )
}

export default AdminHome
