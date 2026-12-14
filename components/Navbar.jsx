
import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onLogout }) {
    return (
        <nav className="navbar">

            <div className="navbar-logo">
                SPHEREBOUND<span>SCAPE</span>
            </div>

            <ul className="navbar-links">

                <li>
                    <NavLink to="/home">
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/discoveries">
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

                <li>
                    <button
                        type="button"
                        className="navbar-logout"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </li>

            </ul>

        </nav>
    );
}

export default Navbar;
