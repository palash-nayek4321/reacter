import React from 'react'
import { useNavigate } from 'react-router-dom'

const Return = () => {
    let navigate = useNavigate();
    function click(){
        navigate("/");
    }
     function clic(){
        navigate(+1);
    } function clicke(){
        navigate(-1);
    }


  return (
    <div>
    <button onClick={click}>Click to return  to home page</button>
    <button onClick={clic}>Back</button>
    <button onClick={clicke}>Next</button>
    </div>

  )
}

export default Return