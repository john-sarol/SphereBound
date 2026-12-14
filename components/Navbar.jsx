import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onLogout }) {

    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* HAMBURGER BUTTON */}
            <button
                className="hamburger-btn"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "✕" : "☰"}
            </button>

            {/* DARK OVERLAY */}
            {isOpen && (
                <div
                    className="navbar-overlay"
                    onClick={closeMenu}
                ></div>
            )}

            {/* LEFT SIDEBAR */}
            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-header">

                    <h2>
                        SPHERE<span>BOUND</span>
                    </h2>

                    <button
                        className="sidebar-close"
                        onClick={closeMenu}
                    >
                        ✕
                    </button>

                </div>

                <div className="sidebar-content">

                    <p className="sidebar-label">
                        MAIN MENU
                    </p>

                    <ul className="sidebar-links">

                        <li>
                            <NavLink to="/home" onClick={closeMenu}>
                                🏠 Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/discovery" onClick={closeMenu}>
                                🌎 Discovery
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/discoveries" onClick={closeMenu}>
                                🔍 My Discoveries
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/profile" onClick={closeMenu}>
                                👤 Profile
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/about" onClick={closeMenu}>
                                ℹ️ About
                            </NavLink>
                        </li>

                    </ul>

                </div>

                <div className="sidebar-footer">

                    <button
                        className="sidebar-logout"
                        onClick={() => {
                            closeMenu();
                            if (onLogout) onLogout();
                        }}
                    >
                        ↪ Logout
                    </button>

                    <p>SPHEREBOUNDSCAPE</p>

                </div>

            </aside>
        </>
    );
}

export default Navbar;