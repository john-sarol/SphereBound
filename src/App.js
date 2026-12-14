import React, { useState } from "react";
import {BrowserRouter, Routes, Route, Navigate, useNavigate} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Discoveries from "./pages/Discoveries";
import About from "./pages/About";

import Navbar from "./components/NavBar";
import SphereIntroduction from "./components/SphereIntroduction";
import ObjectInfoCard from "./components/ObjectInfoCard";
import ExplorationEnvironment from "./components/ExplorationEnvironment";
import { sphereData } from "./components/ClickableObjects";

function AppContent() {
    const [activeObject, setActiveObject] = useState(null);
    const navigate = useNavigate();

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const [selectedSphere, setSelectedSphere] = useState(null);
    const [selectedEnvironment, setSelectedEnvironment] = useState(null);

    const [discoveredObjects, setDiscoveredObjects] = useState(() => {
        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser) {
            return {};
        }

        return JSON.parse(
            localStorage.getItem("discoveredObjects-" + savedUser.username)
        ) || {};
    });

    const handleLogin = (username, password) => {
        const accounts = JSON.parse(
            localStorage.getItem("accounts")
        ) || [];

        const account = accounts.find(
            item =>
                item.username === username &&
                item.password === password
        );

        if (!account) {
            alert("Invalid username or password.");
            return;
        }

        localStorage.setItem("user", JSON.stringify(account));
        setUser(account);

        const savedDiscoveries = JSON.parse(
            localStorage.getItem("discoveredObjects-" + account.username)
        ) || {};

        setDiscoveredObjects(savedDiscoveries);
        navigate("/home");
    };

    const handleRegister = (username, password) => {
        const accounts = JSON.parse(
            localStorage.getItem("accounts")
        ) || [];

        const existingAccount = accounts.find(
            item => item.username === username
        );

        if (existingAccount) {
            alert("Username already exists.");
            return;
        }

        const newAccount = {
            username: username,
            password: password
        };

        accounts.push(newAccount);

        localStorage.setItem("accounts", JSON.stringify(accounts));
        localStorage.setItem("user", JSON.stringify(newAccount));
        localStorage.setItem(
            "discoveredObjects-" + newAccount.username,
            JSON.stringify({})
        );

        setUser(newAccount);
        setDiscoveredObjects({});
        navigate("/home");
    };

    const handleLogout = () => {
        localStorage.removeItem("user");

        setUser(null);
        setSelectedSphere(null);
        setSelectedEnvironment(null);
        setDiscoveredObjects({});

        navigate("/login");
    };

    const handleSelectSphere = (sphere) => {
        const matchingSphere = sphereData.find(
            item =>
                item.id === sphere.id ||
                item.name === sphere.name
        );

        if (!matchingSphere) {
            alert("Sphere information could not be found.");
            return;
        }

        setSelectedSphere(matchingSphere);
        setSelectedEnvironment(matchingSphere.environments[0]);
        navigate("/sphere-introduction");
    };

    const handleStartExploring = () => {
        if (!selectedSphere) {
            return;
        }

        setSelectedEnvironment(selectedSphere.environments[0]);
        navigate("/exploration");
    };

const handleObjectClick = (object) => {
    if (!selectedSphere || !selectedEnvironment || !user) {
        return;
    }

    const objectKey =
        selectedSphere.id + "-" +
        selectedEnvironment.id + "-" +
        object.id;

    const updatedDiscoveries = {
        ...discoveredObjects,
        [objectKey]: {
            object: object,
            sphereId: selectedSphere.id,
            sphereName: selectedSphere.name,
            environmentId: selectedEnvironment.id,
            environmentName: selectedEnvironment.name
        }
    };

    setDiscoveredObjects(updatedDiscoveries);

    localStorage.setItem(
        "discoveredObjects-" + user.username,
        JSON.stringify(updatedDiscoveries)
    );

    setActiveObject(object);
};

    return (
        <>
            {user && <Navbar onLogout={handleLogout} />}

            <Routes>
                <Route
                    path="/"
                    element={
                        user
                            ? <Navigate to="/home" replace />
                            : <Navigate to="/login" replace />
                    }
                />

                <Route
                    path="/login"
                    element={
                        user
                            ? <Navigate to="/home" replace />
                            : (
                                <Login
                                    onLogin={handleLogin}
                                    onGoToRegister={() => navigate("/register")}
                                />
                            )
                    }
                />

                <Route
                    path="/register"
                    element={
                        user
                            ? <Navigate to="/home" replace />
                            : (
                                <Register
                                    onRegister={handleRegister}
                                    onGoToLogin={() => navigate("/login")}
                                />
                            )
                    }
                />

                <Route
                    path="/home"
                    element={
                        user
                            ? <Home onStart={handleSelectSphere} />
                            : <Navigate to="/login" replace />
                    }
                />

                <Route
                    path="/sphere-introduction"
                    element={
                        user && selectedSphere
                            ? (
                                <SphereIntroduction
                                    sphere={selectedSphere}
                                    onStart={handleStartExploring}
                                    onClose={() => navigate("/home")}
                                />
                            )
                            : <Navigate to="/home" replace />
                    }
                />

                <Route
                    path="/exploration"
                    element={
                        user && selectedSphere && selectedEnvironment
                            ? (
                                <>
                                    <ExplorationEnvironment
                                        sphere={selectedSphere}
                                        environment={selectedEnvironment}
                                        onSelectEnvironment={(environment) => {
                                            setSelectedEnvironment(environment);
                                            setActiveObject(null);
                                        }}
                                        discoveredObjects={discoveredObjects}
                                        onObjectClick={handleObjectClick}
                                        onBack={() => {
                                            setActiveObject(null);
                                            navigate("/home");
                                        }}
                                    />
                                    <ObjectInfoCard
                                        object={activeObject}
                                        sphere={selectedSphere}
                                        environment={selectedEnvironment}
                                        onClose={() => setActiveObject(null)}
                                    />
                                </>
                            )
                            : <Navigate to="/home" replace />
                    }
                />

                <Route
                    path="/profile"
                    element={
                        user
                            ? <Profile user={user} onLogout={handleLogout} />
                            : <Navigate to="/login" replace />
                    }
                />

                <Route
                    path="/discoveries"
                    element={
                        user
                            ? (
                                <Discoveries
                                    user={user}
                                    discoveredObjects={discoveredObjects}
                                />
                            )
                            : <Navigate to="/login" replace />
                    }
                />

                <Route
                    path="/about"
                    element={
                        user
                            ? <About />
                            : <Navigate to="/login" replace />
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
