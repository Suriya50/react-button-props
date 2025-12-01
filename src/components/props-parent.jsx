import React from 'react'
import Props from './props';


const Props_Parent = () => {

  const data = 10

  
  const user = {
    name: "surya",
    age: 20,
    city: "Chennai"
  };
  return (
    <>
    <div>
      <h1>{data}</h1>
      This is props 
    

      <h2>props concept</h2>
    </div>

    <div>

          <h2>Parent Component</h2>

      
      <Props userDetails ={user} />


    </div>
    
    </>
  )
}

export default Props_Parent