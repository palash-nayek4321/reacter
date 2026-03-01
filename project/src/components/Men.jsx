import React, { createContext } from 'react'

export const cs = createContext();
const Men = (props) => {
  return (
       <cs.Provider value="palash child">
          {props.children}
          <h1> hello i am under the water</h1>
       </cs.Provider>
  )
}

export default Men