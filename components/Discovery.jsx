
import React, { useState } from "react";
import "./discovery.css";

function Discoveries({ user, discoveredObjects }) {
    const [selectedObject, setSelectedObject] = useState(null);

    const discoveries = Object.values(discoveredObjects || {});

    const sphereNames = [
        "Atmosphere",
        "Hydrosphere",
        "Geosphere",
        "Biosphere"
    ];

    return (
        <div className="container">
            <header>
                <h1>My Discoveries</h1>
                <p>
                    Explore the objects you have collected, {user.username}.
                </p>
            </header>

            <div className="discovery-summary">
                <h2>{discoveries.length}</h2>
                <p>Objects Discovered</p>
            </div>

            {discoveries.length === 0 ? (
                <div className="empty-discoveries">
                    <h2>No discoveries yet!</h2>
                    <p>
                        Start exploring the Earth's spheres and discover
                        interesting objects along the way.
                    </p>
                </div>
            ) : (
                sphereNames.map((sphereName) => {
                    const sphereDiscoveries = discoveries.filter(
                        item => item.sphereName === sphereName
                    );

                    if (sphereDiscoveries.length === 0) {
                        return null;
                    }

                    const environments = [
                        ...new Set(
                            sphereDiscoveries.map(
                                item => item.environmentName
                            )
                        )
                    ];

                    return (
                        <section
                            className="discovery-sphere-section"
                            key={sphereName}
                        >
                            <h2>{sphereName}</h2>

                            {environments.map((environmentName) => {
                                const environmentDiscoveries =
                                    sphereDiscoveries.filter(
                                        item =>
                                            item.environmentName ===
                                            environmentName
                                    );

                                return (
                                    <div
                                        className="discovery-environment"
                                        key={environmentName}
                                    >
                                        <h3>{environmentName}</h3>

                                        <div className="discovery-cards">
                                            {environmentDiscoveries.map(
                                                (item) => {
                                                    const object =
                                                        item.object;

                                                    const isSelected =
                                                        selectedObject ===
                                                        item.sphereId + "-" +
                                                        item.environmentId + "-" +
                                                        object.id;

                                                    const objectKey =
                                                        item.sphereId + "-" +
                                                        item.environmentId + "-" +
                                                        object.id;

                                                    return (
                                                        <div
                                                            className="card"
                                                            key={objectKey}
                                                            onClick={() =>
                                                                setSelectedObject(
                                                                    isSelected
                                                                        ? null
                                                                        : objectKey
                                                                )
                                                            }
                                                        >
                                                            {object.image ? (
                                                                <img
                                                                    src={object.image}
                                                                    alt={object.name}
                                                                />
                                                            ) : (
                                                                <div className="discovery-icon">
                                                                    {object.icon}
                                                                </div>
                                                            )}

                                                            <h3>{object.name}</h3>

                                                            {isSelected && (
                                                                <div className="discovery-details">
                                                                    <p>
                                                                        {object.info}
                                                                    </p>

                                                                    <p>
                                                                        <strong>
                                                                            Origin:
                                                                        </strong>{" "}
                                                                        {object.origin}
                                                                    </p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                }
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </section>
                    );
                })
            )}
        </div>
    );
}

export default Discoveries;
