import React, { useState, useEffect } from "react";
import CharacterController from "./CharacterController";

const spheres = [
  {
    name: "Biosphere",
    image: `${process.env.PUBLIC_URL}/assets/sphere-biosphere.png`
  },
  {
    name: "Atmosphere",
    image: `${process.env.PUBLIC_URL}/assets/sphere-atmosphere.png`
  },
  {
    name: "Geosphere",
    image: `${process.env.PUBLIC_URL}/assets/sphere-geosphere.png`
  },
  {
    name: "Hydrosphere",
    image: `${process.env.PUBLIC_URL}/assets/sphere-hydrosphere.png`
  }
];

const sphereFeatures = {
  Biosphere: [
    {
      name: "Plants",
      subtitle: "Plant life",
      fact: "Plants use sunlight to make food and support many food webs.",
      position: 3
    },
    {
      name: "Animals",
      subtitle: "Animal life",
      fact: "Animals depend on other organisms and interact with their ecosystems.",
      position: 11
    },
    {
      name: "Microorganisms",
      subtitle: "Tiny life",
      fact: "Microorganisms help break down matter and recycle nutrients.",
      position: 19
    }
  ],
  Atmosphere: [
    {
      name: "Troposphere",
      subtitle: "0–12 km",
      fact: "Ang troposphere ang pinakamababang layer at dito nangyayari ang karamihan ng weather.",
      position: 28
    },
    {
      name: "Stratosphere",
      subtitle: "12–50 km",
      fact: "Ang stratosphere ay tahanan ng ozone layer na nagpoprotekta sa Earth mula sa UV rays.",
      position: 36
    },
    {
      name: "Mesosphere",
      subtitle: "50–80 km",
      fact: "Ang mesosphere ang layer kung saan karamihan sa mga meteors ang nasusunog.",
      position: 44
    }
  ],
  Geosphere: [
    {
      name: "Crust",
      subtitle: "Outer layer",
      fact: "Ang crust ang manipis at solidong panlabas na layer ng Earth kung saan tayo nakatira.",
      position: 53
    },
    {
      name: "Mantle",
      subtitle: "Hot rock",
      fact: "Mainit na bato sa mantle ang mabagal gumalaw sa loob ng napakahabang panahon.",
      position: 61
    },
    {
      name: "Core",
      subtitle: "Earth's center",
      fact: "Ang core ay pangunahing binubuo ng iron at nickel; likido ang outer core at solid ang inner core.",
      position: 69
    }
  ],
  Hydrosphere: [
    {
      name: "Oceans",
      subtitle: "Salt water",
      fact: "Nasa mga karagatan ang karamihan ng tubig sa Earth, at maalat ang tubig nito.",
      position: 78
    },
    {
      name: "Rivers & Lakes",
      subtitle: "Fresh water",
      fact: "Ang mga ilog at lawa ay mga anyo ng tubig-tabang sa ibabaw ng lupa.",
      position: 86
    },
    {
      name: "Ice & Glaciers",
      subtitle: "Frozen water",
      fact: "Nakaimbak bilang yelo at glacier ang malaking bahagi ng tubig-tabang sa Earth.",
      position: 94
    }
  ]
};

function ExplorationEnvironment({ startingSphere, onBack }) {
  const foundStartingIndex = spheres.findIndex(
    (sphere) => sphere.name === startingSphere
  );
  const startingIndex = Math.max(0, foundStartingIndex);
  const [position, setPosition] = useState(startingIndex * 25 + 2);
  const [discoveredFeature, setDiscoveredFeature] = useState(null);
  const currentIndex = Math.min(spheres.length - 1, Math.floor(position / 25));
  const currentSphere = spheres[currentIndex];
  const scrollOffset = Math.min(75, Math.max(0, position - 7.5));
  const currentFeatures = sphereFeatures[currentSphere.name];
  const activeFeature = currentFeatures.find(
    (feature) => Math.abs(position - feature.position) <= 1
  );

  function moveCharacter(amount) {
    setPosition((previous) => Math.min(98.75, Math.max(0, previous + amount)));
  }

  function discoverFeature() {
    if (activeFeature) setDiscoveredFeature(activeFeature.name);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setPosition((previous) =>
          Math.min(98.75, Math.max(0, previous + direction * 2))
        );
      } else if (event.key.toLowerCase() === "e" && activeFeature) {
        event.preventDefault();
        setDiscoveredFeature(activeFeature.name);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeFeature]);

  return (
    <div className="exploration">
      <header className="game-header">
        <div className="game-brand">
          <span className="brand-icon" aria-hidden="true">S</span>
          <div>
            <p className="brand-eyebrow">SPHEREBOUND</p>
            <h2>Earth Explorer</h2>
          </div>
        </div>

        <div className="sphere-status" aria-live="polite">
          <div className="status-heading">
            <span className="status-label">NOW EXPLORING</span>
            <strong>{currentSphere.name}</strong>
          </div>
          <div
            className="sphere-progress"
            aria-label={`Sphere ${currentIndex + 1} of ${spheres.length}`}
          >
            {spheres.map((sphere, index) => (
              <span
                key={sphere.name}
                className={index <= currentIndex ? "progress-step active" : "progress-step"}
              />
            ))}
          </div>
          <span className="sphere-count">
            {String(currentIndex + 1).padStart(2, "0")} / 04
          </span>
        </div>

        <button className="home-button" type="button" onClick={onBack}>
          <span aria-hidden="true">⌂</span>
          <span>Home</span>
        </button>
      </header>

      <div className="viewport">
        <div
          className="world"
          style={{ transform: `translateX(-${scrollOffset}%)` }}
        >
          {spheres.map((sphere) => (
            <div className="panel" key={sphere.name}>
              <img src={sphere.image} alt={`${sphere.name} landscape`} />
            </div>
          ))}
          <div className="sphere-features" aria-label={`${currentSphere.name} features`}>
            {currentFeatures.map((feature, index) => (
              <div
                className="sphere-feature"
                key={feature.name}
                style={{
                  left: `${feature.position}%`,
                  bottom: `${22 + index * 16}%`
                }}
              >
                <span className="feature-dot" aria-hidden="true" />
                <strong>{feature.name}</strong>
                <small>{feature.subtitle}</small>
              </div>
            ))}
          </div>
          <CharacterController position={position} />
        </div>

        <div className="controls">
          {activeFeature && discoveredFeature !== activeFeature.name && (
            <button
              className="interaction-button"
              type="button"
              onClick={discoverFeature}
            >
              <span>Discover {activeFeature.name}</span>
              <span className="control-label">PRESS E</span>
            </button>
          )}
          <button
            className="move-button"
            aria-label="Move left"
            onClick={() => moveCharacter(-2)}
          >
            <span aria-hidden="true">←</span>
            <span className="control-label">MOVE LEFT</span>
          </button>
          <button
            className="move-button"
            aria-label="Move right"
            onClick={() => moveCharacter(2)}
          >
            <span className="control-label">MOVE RIGHT</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {activeFeature && discoveredFeature === activeFeature.name && (
          <p className="interaction-message feature-message" role="status">
            <strong>{activeFeature.name}</strong>
            <span>{activeFeature.fact}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default ExplorationEnvironment;
