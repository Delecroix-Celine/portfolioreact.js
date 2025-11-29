import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink to="/" className="navbar-brand">JOHN DOE</NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end>HOME</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>SERVICES</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/portfolio" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>PORTFOLIO</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>CONTACT</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/mentions-legales" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>MENTIONS LÉGALES</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}