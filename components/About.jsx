import React from "react";
import "./About.css";

function About() {
    return (
        <div className="about-page">

            <section className="about-header">
                <h1>ABOUT SPHEREBOUND</h1>
                <p>Discover, Explore, and Learn About Our Planet.</p>
            </section>

            <section className="about-content">
                <h2>What is SphereBound?</h2>
                <p>
                    SphereBound is an educational exploration website
                    that helps users learn about Earth's four major
                    spheres: Biosphere, Geosphere, Atmosphere, and
                    Hydrosphere.
                </p>

                <h2>Our Mission</h2>
                <p>
                    Our mission is to make learning about Earth
                    interactive, enjoyable, and accessible through
                    exploration and discovery.
                </p>

                <h2>What You Can Explore</h2>

                <div className="about-cards">

                    <div className="about-card">
                        <h3>Biosphere</h3>
                        <p>Learn about living organisms and ecosystems.</p>
                    </div>

                    <div className="about-card">
                        <h3>Geosphere</h3>
                        <p>Discover rocks, soil, and Earth's structure.</p>
                    </div>

                    <div className="about-card">
                        <h3>Atmosphere</h3>
                        <p>Explore the air and gases surrounding Earth.</p>
                    </div>

                    <div className="about-card">
                        <h3>Hydrosphere</h3>
                        <p>Learn about Earth's water resources.</p>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default About;