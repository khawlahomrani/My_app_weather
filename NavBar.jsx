import React from "react";
import { NavLink } from 'react-router-dom';
import '../style/NavBar.css';

function NavBar(){
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/weather" className={({ isActive }) => isActive ? 'active' : ''}>
            Météo
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
            A propos
          </NavLink>
        </li>
        <li>
          <NavLink to="/Login" className={({ isActive }) => isActive ? 'active' : ''}>
            s'identifier
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
export default NavBar;