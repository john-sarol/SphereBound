import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            {/* LOGO */}
            <div className="navbar-logo">
                SPHEREBOUND<span>SCAPE</span>
            </div>

            {/* NAVIGATION LINKS */}
            <ul className="navbar-links">

                <li>
                    <NavLink to="/" end>
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/discovery">
                        Discovery
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/about">
                        About
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/profile">
                        Profile
                    </NavLink>
                </li>

            </ul>

        </nav>
    );
}

export default Navbar;