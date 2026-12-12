import React, { useState } from "react";
import ExplorationEnvironment from "./ExplorationEnvironment";
import "./discovery.css";

// Import sphere images from src
import biosphereImage from "../assets/biosphere.jpg";
import geosphereImage from "../assets/geosphere.jpg";
import atmosphereImage from "../assets/atmosphere.jpg";
import hydrosphereImage from "../assets/hydrosphere.jpg";

function Discovery() {
const [selectedSphere, setSelectedSphere] = useState(null);

const spheres = [
    {
        name: "Biosphere",
        image: biosphereImage,
        description: "Discover the beauty of nature."
    },
    {
        name: "Geosphere",
        image: geosphereImage,
        description: "Explore Earth's rocks, soil, and structure."
    },
    {
        name: "Atmosphere",
        image: atmosphereImage,
        description: "Explore the air surrounding our planet."
    },
    {
        name: "Hydrosphere",
        image: hydrosphereImage,
        description: "Discover Earth's oceans, rivers, and lakes."
    }
];

// Open Exploration Environment
function openExploration(sphereName) {
    setSelectedSphere(sphereName);
}

// Return to Discovery Page
function backToDiscovery() {
    setSelectedSphere(null);
}

// Display Exploration Environment
if (selectedSphere) {
    return (
        <ExplorationEnvironment
            startingSphere={selectedSphere}
            onBack={backToDiscovery}
        />
    );
}

return (
    <div className="container">

        {/* HEADER */}
        <header>
            <button className="menu">☰</button>
            <h1>Discovery Page</h1>
        </header>

        {/* SPHERE CARDS */}
        <div className="discovery-cards">

            {spheres.map((sphere) => (
                <div
                    className="card"
                    key={sphere.name}
                    onClick={() => openExploration(sphere.name)}
                >

                    <img
                        src={sphere.image}
                        alt={sphere.name}
                    />

                    <h3>{sphere.name.toUpperCase()}</h3>

                    <p>{sphere.description}</p>

                    <button
                        type="button"
                        onClick={() => openExploration(sphere.name)}
                    >
                        EXPLORE
                    </button>

                </div>
            ))}

        </div>

        {/* BACK BUTTON */}
        <button
            className="back-btn"
            onClick={() => {
                window.location.href = "/profile";
            }}
        >
            BACK
        </button>

    </div>
);

}

export default Discovery;