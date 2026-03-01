import React from 'react'
import { Link, Outlet } from "react-router-dom";

const Collection = () => {
  return (
    <>
      <Link to='/collection/men'>Men</Link>
    //   <Link to='/collection/women'>women</Link>
      <Outlet />
      </>

  )
}

export default Collection