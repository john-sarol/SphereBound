
import React, { useState } from "react";
import "../Auth.css";

function Register({ onRegister, onGoToLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setError("");

        if (onRegister) {
            onRegister(username, password);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>SphereBound</h1>
                <p>Create your explorer account.</p>

                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose a username"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter your password again"
                    required
                />

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-button">
                    REGISTER
                </button>

                <p className="auth-switch">
                    Already have an account?

                    <button
                        type="button"
                        onClick={onGoToLogin}
                    >
                        Login
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Register;
