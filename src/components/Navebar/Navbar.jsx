import React from 'react'
import { NavLink } from 'react-router-dom'
import styte from './Navbar.module.css'

const Navbar = () => {
  return (
    <div className= {styte['Nav-container']}>
        <ul>
            <li>
                <NavLink to = "/" className={({isActive})=> isActive ? styte['active'] : ''}>Home</NavLink>
            </li>
            <li>
                <NavLink to= "/contact" className={({isActive})=> isActive ? styte['active'] : ''} >Contact</NavLink>
            </li>
        </ul>
    </div>
  )
}

export default Navbar