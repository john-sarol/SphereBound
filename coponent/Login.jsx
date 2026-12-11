
import React, { useState } from "react";
import "../Auth.css";

function Login({ onLogin, onGoToRegister }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }

        setError("");

        if (onLogin) {
            onLogin(username, password);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>SphereBound</h1>
                <p>Welcome back, explorer!</p>

                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                />

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-button">
                    LOGIN
                </button>

                <p className="auth-switch">
                    Don't have an account?

                    <button
                        type="button"
                        onClick={onGoToRegister}
                    >
                        Register
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Login;
