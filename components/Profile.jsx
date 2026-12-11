import React, { useEffect, useState } from "react";
import "./profile.css";

function Profile() {
const [discoveredObjects, setDiscoveredObjects] = useState({});

// Load saved discoveries
useEffect(() => {
    function updateProfile() {
        const savedDiscoveries =
            JSON.parse(localStorage.getItem("discoveredObjects")) || {};

        setDiscoveredObjects(savedDiscoveries);
    }

    updateProfile();

    window.addEventListener("profileUpdated", updateProfile);

    return () => {
        window.removeEventListener("profileUpdated", updateProfile);
    };
}, []);

// Sphere data
const sphereData = [
    { name: "Biosphere", icon: "🌿", total: 18 },
    { name: "Geosphere", icon: "⛰️", total: 18 },
    { name: "Atmosphere", icon: "☁️", total: 18 },
    { name: "Hydrosphere", icon: "💧", total: 18 }
];

// Calculate total discoveries
const totalDiscovered = Object.keys(discoveredObjects).filter(
    (key) => discoveredObjects[key]
).length;

// 10 EXP per discovered object
const totalEXP = totalDiscovered * 10;

// Calculate completed topics
const completedAchievements = sphereData.reduce(
    (count, sphere) => {
        const sphereDiscoveries = Object.keys(discoveredObjects).filter(
            (key) =>
                key.startsWith(`${sphere.name}-`) &&
                discoveredObjects[key]
        );

        return count + Math.floor(sphereDiscoveries.length / 6);
    },
    0
);

return (
    <div className="profile-page">

        {/* PLAYER STATISTICS */}
        <section className="statistics-section">
            <h2>PLAYER STATISTICS</h2>

            <div className="statistics-grid">

                <div className="stat-card">
                    <h3>Total EXP</h3>
                    <p>{totalEXP}</p>
                </div>

                <div className="stat-card">
                    <h3>Objects Discovered</h3>
                    <p>{totalDiscovered}/72</p>
                </div>

                <div className="stat-card">
                    <h3>Achievements</h3>
                    <p>{completedAchievements}</p>
                </div>

                <div className="stat-card">
                    <h3>Current Rank</h3>
                    <p>
                        {totalEXP >= 500 ? "Master Explorer" :
                         totalEXP >= 200 ? "Adventurer" :
                         "Beginner"}
                    </p>
                </div>

            </div>
        </section>

        {/* SPHERE MASTERY */}
        <section className="sphere-mastery">
            <h2>SPHERE MASTERY</h2>

            <div className="sphere-list">

                {sphereData.map((sphere) => {

                    const discoveredCount = Object.keys(
                        discoveredObjects
                    ).filter(
                        (key) =>
                            key.startsWith(`${sphere.name}-`) &&
                            discoveredObjects[key]
                    ).length;

                    const progress = Math.min(
                        (discoveredCount / sphere.total) * 100,
                        100
                    );

                    return (
                        <div
                            className="sphere-item"
                            key={sphere.name}
                        >

                            <div className="sphere-info">

                                <span className="sphere-name">
                                    {sphere.icon} {sphere.name}
                                </span>

                                <span className="sphere-count">
                                    {discoveredCount}/{sphere.total}
                                </span>

                            </div>

                            <div className="sphere-progress">

                                <div
                                    className="sphere-progress-fill"
                                    style={{
                                        width: `${progress}%`
                                    }}
                                ></div>

                            </div>

                        </div>
                    );
                })}

            </div>
        </section>

    </div>
);

}

export default Profile;