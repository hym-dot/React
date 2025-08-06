import React from 'react'
import './Aside.css'

function Aside() {
  return (
    <aside>
         <h3>Aside Section</h3>
         <ul className="aside-links">
        <li><a href="#">link 1</a></li>
        <li><a href="#">link 2</a></li>
        <li><a href="#">link 3</a></li>
        <li><a href="#">link 4</a></li>
        <li><a href="#">link 5</a></li>
      </ul>
     
    </aside>
  )
}

export default Aside