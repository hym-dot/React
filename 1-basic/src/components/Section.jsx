import React from 'react'
import './Section.css'

const Section=()=>{
    const name = 'Alice'
    const age = 25
    const numbers = [1,2,3,4]
    const obj = {
        city: 'Seoul',
        hobby: 'piano',
    }
    const isLoggedIn=true
  return (
    <section>
        <p>
            {isLoggedIn? <div>hello</div>: <div>goodbye</div> }
        </p>
    <h1>my name is : {name} </h1>    
    <h2>my age is : {age} </h2>
    <h3>Array : {numbers[3]} </h3>
    <h4>Object : {obj.hobby} </h4>
    </section>
  )
}

export default Section