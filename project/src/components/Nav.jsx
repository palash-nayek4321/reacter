import React from 'react'
import { Link } from "react-router-dom";

const Nav = (props) => {
  function changeme(){
    if(props.theme==="dark"){
      props.change("light");
    }
    else{
       props.change("dark");

    }
    
  }
  return (
    <div>
          <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Navigation Links */}
        <ul className="flex space-x-6">
          <li>
            <a 
              href="/" 
              className="hover:text-yellow-400 transition duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="/about" 
              className="hover:text-yellow-400 transition duration-300"
            >
              About
            </a>
          </li>
            <li>
            <a 
              href="/collection" 
              className="hover:text-yellow-400 transition duration-300"
            >
              collect
            </a>
          </li>
        </ul>
        <button onClick={changeme}> click me</button>

      </div>
    </nav>
    </div>
  )
}

export default Nav