import React from 'react'
import './Nav.css'

function Nav() {
  const menuList = [
    { id: 1, name: 'Home', link: '/' },
    { id: 2, name: 'About', link: '/about' },
    { id: 3, name: 'Services', link: '/services' },
    { id: 4, name: 'Contact', link: '/contact' }
  ];

  return (
    <nav>
      <ul>
        {menuList.map((menu) => (
          <li key={menu.id}>
            <a href={menu.link}>{menu.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav