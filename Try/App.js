import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const sphereData = {
    atmosphere: {
        name: "Atmosphere",
        icon: "☁️",
        description: "The atmosphere is the layer of gases surrounding Earth. It protects life, regulates temperature, and provides the air we breathe.",
        environments: [
            {
                name: "Troposphere",
                theme: "troposphere",
                objects: [
                    { id: "at-cloud", name: "Cloud", icon: "☁️", part: 0, left: 25, top: 100, info: "Clouds form when water vapor condenses into tiny water droplets or ice crystals." },
                    { id: "at-bird", name: "Bird", icon: "🐦", part: 0, left: 65, top: 210, info: "Birds fly through the lower atmosphere using their wings and air currents." },
                    { id: "at-rain", name: "Rain", icon: "🌧️", part: 1, left: 35, top: 120, info: "Rain is precipitation that falls from clouds when water droplets become heavy." }
                ]
            },
            {
                name: "Stratosphere",
                theme: "stratosphere",
                objects: [
                    { id: "at-ozone", name: "Ozone Layer", icon: "🛡️", part: 0, left: 30, top: 100, info: "The ozone layer absorbs much of the Sun's harmful ultraviolet radiation." },
                    { id: "at-plane", name: "Airplane", icon: "✈️", part: 0, left: 70, top: 210, info: "Some airplanes fly in the lower stratosphere." },
                    { id: "at-sun", name: "Sun", icon: "☀️", part: 1, left: 40, top: 90, info: "The Sun provides energy that drives many atmospheric processes." }
                ]
            },
            {
                name: "Mesosphere",
                theme: "mesosphere",
                objects: [
                    { id: "at-meteor", name: "Meteor", icon: "☄️", part: 0, left: 40, top: 120, info: "Many meteors burn up as they travel through the mesosphere." },
                    { id: "at-stars", name: "Stars", icon: "⭐", part: 1, left: 50, top: 180, info: "Stars are distant objects that produce their own light." }
                ]
            }
        ]
    },

    hydrosphere: {
        name: "Hydrosphere",
        icon: "🌊",
        description: "The hydrosphere includes all water found on Earth, including oceans, rivers, lakes, groundwater, and frozen water.",
        environments: [
            {
                name: "Oceans",
                theme: "ocean",
                objects: [
                    { id: "hy-fish", name: "Fish", icon: "🐠", part: 0, left: 25, top: 220, info: "Fish are aquatic animals that use gills to extract oxygen from water." },
                    { id: "hy-coral", name: "Coral", icon: "🪸", part: 0, left: 70, top: 290, info: "Corals are marine animals that build reef structures and support biodiversity." },
                    { id: "hy-turtle", name: "Sea Turtle", icon: "🐢", part: 1, left: 40, top: 190, info: "Sea turtles are reptiles adapted to life in the ocean." }
                ]
            },
            {
                name: "Rivers",
                theme: "river",
                objects: [
                    { id: "hy-waterfall", name: "Waterfall", icon: "💧", part: 0, left: 30, top: 100, info: "A waterfall forms where flowing water drops over a steep surface." },
                    { id: "hy-frog", name: "Frog", icon: "🐸", part: 0, left: 70, top: 260, info: "Frogs are amphibians that commonly live near freshwater." },
                    { id: "hy-plant", name: "Water Plant", icon: "🌿", part: 1, left: 45, top: 190, info: "Aquatic plants provide food and shelter for organisms." }
                ]
            },
            {
                name: "Lakes",
                theme: "lake",
                objects: [
                    { id: "hy-duck", name: "Duck", icon: "🦆", part: 0, left: 35, top: 160, info: "Ducks are water birds commonly found in lakes and wetlands." },
                    { id: "hy-lily", name: "Lily Pad", icon: "🪷", part: 1, left: 50, top: 270, info: "Lily pads are floating leaves of aquatic plants." }
                ]
            }
        ]
    },

    geosphere: {
        name: "Geosphere",
        icon: "⛰️",
        description: "The geosphere includes the solid parts of Earth, such as rocks, minerals, soil, mountains, and Earth's internal layers.",
        environments: [
            {
                name: "Crust",
                theme: "mountain",
                objects: [
                    { id: "ge-mountain", name: "Mountain", icon: "⛰️", part: 0, left: 30, top: 110, info: "Mountains are elevated landforms created by geological processes." },
                    { id: "ge-rock", name: "Rock", icon: "🪨", part: 0, left: 70, top: 280, info: "Rocks are naturally occurring solid materials made of minerals." },
                    { id: "ge-tree", name: "Tree", icon: "🌲", part: 1, left: 40, top: 180, info: "Trees grow in soil, which is part of Earth's outer solid surface." }
                ]
            },
            {
                name: "Mantle",
                theme: "volcano",
                objects: [
                    { id: "ge-volcano", name: "Volcano", icon: "🌋", part: 0, left: 35, top: 100, info: "Volcanoes are openings through which molten rock and gases can reach Earth's surface." },
                    { id: "ge-magma", name: "Magma", icon: "🔥", part: 0, left: 70, top: 260, info: "Magma is molten rock found beneath Earth's surface." },
                    { id: "ge-mineral", name: "Mineral", icon: "💎", part: 1, left: 45, top: 180, info: "Minerals are naturally occurring substances with specific chemical compositions." }
                ]
            },
            {
                name: "Core",
                theme: "core",
                objects: [
                    { id: "ge-iron", name: "Iron", icon: "⚙️", part: 0, left: 35, top: 180, info: "Earth's core is primarily composed of iron and nickel." },
                    { id: "ge-earth", name: "Earth", icon: "🌍", part: 1, left: 50, top: 100, info: "Earth's core consists of a liquid outer core and a solid inner core." }
                ]
            }
        ]
    },

    biosphere: {
        name: "Biosphere",
        icon: "🌳",
        description: "The biosphere is the part of Earth where life exists. It includes all living organisms and the environments they inhabit.",
        environments: [
            {
                name: "Forest",
                theme: "forest",
                objects: [
                    { id: "bi-deer", name: "Deer", icon: "🦌", part: 0, left: 25, top: 245, info: "Deer are herbivorous mammals that feed on leaves, grass, and other vegetation. They are important members of forest food webs." },
                    { id: "bi-mushroom", name: "Mushroom", icon: "🍄", part: 0, left: 70, top: 300, info: "Mushrooms are fungi that help decompose dead organic matter and recycle nutrients into the soil." },
                    { id: "bi-bird", name: "Bird", icon: "🐦", part: 1, left: 45, top: 130, info: "Birds help ecosystems through seed dispersal, pollination, and insect control." }
                ]
            },
            {
                name: "Grassland",
                theme: "grassland",
                objects: [
                    { id: "bi-lion", name: "Lion", icon: "🦁", part: 0, left: 30, top: 250, info: "Lions are carnivores and apex predators that help maintain balance in grassland ecosystems." },
                    { id: "bi-zebra", name: "Zebra", icon: "🦓", part: 0, left: 70, top: 260, info: "Zebras are grazing mammals that feed on grasses and contribute to grassland food webs." },
                    { id: "bi-grass", name: "Grass", icon: "🌾", part: 1, left: 45, top: 290, info: "Grasses are primary producers that convert sunlight into chemical energy through photosynthesis." }
                ]
            },
            {
                name: "Wetland",
                theme: "wetland",
                objects: [
                    { id: "bi-frog", name: "Frog", icon: "🐸", part: 0, left: 35, top: 280, info: "Frogs are amphibians that often live in moist environments and help control insect populations." },
                    { id: "bi-lily", name: "Water Lily", icon: "🪷", part: 1, left: 50, top: 300, info: "Water lilies are aquatic plants that provide shelter and shade for organisms in wetlands." }
                ]
            }
        ]
    }
};

const getRanks = (count) => {
    if (count >= 30) {
        return {
            name: "Earth Master",
            icon: "🏆",
            next: null,
            target: 30
        };
    }

    if (count >= 20) {
        return {
            name: "Planet Protector",
            icon: "🌎",
            next: "Earth Master",
            target: 30
        };
    }

    if (count >= 10) {
        return {
            name: "Earth Guardian",
            icon: "🌳",
            next: "Planet Protector",
            target: 20
        };
    }

    if (count >= 5) {
        return {
            name: "Nature Explorer",
            icon: "🌿",
            next: "Earth Guardian",
            target: 10
        };
    }

    return {
        name: "Seedling",
        icon: "🌱",
        next: "Nature Explorer",
        target: 5
    };
};

function App() {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("sphereboundSession"));
        } catch {
            return null;
        }
    });

    const [page, setPage] = useState(() => {
        return localStorage.getItem("sphereboundSession")
            ? "home"
            : "login";
    });

    const [menuOpen, setMenuOpen] = useState(false);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [selectedSphere, setSelectedSphere] = useState("biosphere");
    const [selectedObject, setSelectedObject] = useState(null);
    const [expandedDiscovery, setExpandedDiscovery] = useState(null);

    const [discovered, setDiscovered] = useState([]);

    const [playerX, setPlayerX] = useState(100);
    const [viewportWidth, setViewportWidth] = useState(900);

    const viewportRef = useRef(null);

    const currentSphere = sphereData[selectedSphere];

    const allObjects = Object.entries(sphereData).flatMap(
        ([sphereKey, sphere]) =>
            sphere.environments.flatMap(
                (environment, environmentIndex) =>
                    environment.objects.map(object => ({
                        ...object,
                        sphere: sphere.name,
                        sphereKey,
                        environment: environment.name,
                        environmentIndex
                    }))
            )
    );

    const discoveredObjects = allObjects.filter(object =>
        discovered.includes(object.id)
    );

    const rank = getRanks(discovered.length);

    const nextRankProgress = rank.next
        ? Math.min(
            100,
            (discovered.length / rank.target) * 100
        )
        : 100;

    const worldWidth = viewportWidth * 6;

    const cameraX = Math.max(
        0,
        Math.min(
            playerX - viewportWidth * 0.4,
            worldWidth - viewportWidth
        )
    );

    const currentPanel = Math.min(
        5,
        Math.floor(playerX / viewportWidth)
    );

    const currentEnvironmentIndex = Math.floor(currentPanel / 2);

    const currentEnvironment =
        currentSphere.environments[currentEnvironmentIndex];

    const accountKey = user
        ? "sphereboundProgress_" + user.username.toLowerCase()
        : "";

    useEffect(() => {
        if (!user) return;

        const saved = JSON.parse(
            localStorage.getItem(accountKey) || "[]"
        );

        setDiscovered(saved);
    }, [user, accountKey]);

    useEffect(() => {
        const updateWidth = () => {
            if (viewportRef.current) {
                setViewportWidth(viewportRef.current.clientWidth);
            }
        };

        updateWidth();

        window.addEventListener("resize", updateWidth);

        return () => {
            window.removeEventListener("resize", updateWidth);
        };
    }, [page]);

    useEffect(() => {
        if (page !== "explore") return;

        const handleMovement = (event) => {
            if (
                event.target.tagName === "INPUT" ||
                event.target.tagName === "TEXTAREA"
            ) {
                return;
            }

            if (
                event.key === "ArrowRight" ||
                event.key.toLowerCase() === "d"
            ) {
                event.preventDefault();

                setPlayerX(current =>
                    Math.min(current + 35, worldWidth - 70)
                );
            }

            if (
                event.key === "ArrowLeft" ||
                event.key.toLowerCase() === "a"
            ) {
                event.preventDefault();

                setPlayerX(current =>
                    Math.max(20, current - 35)
                );
            }
        };

        window.addEventListener("keydown", handleMovement);

        return () => {
            window.removeEventListener("keydown", handleMovement);
        };
    }, [page, worldWidth]);

    const handleRegister = (event) => {
        event.preventDefault();
        setError("");

        const cleanUsername = username.trim();

        if (cleanUsername.length < 3) {
            setError("Username must have at least 3 characters.");
            return;
        }

        if (password.length < 8) {
            setError("Password must have at least 8 characters.");
            return;
        }

        const users = JSON.parse(
            localStorage.getItem("sphereboundUsers") || "[]"
        );

        const exists = users.some(
            account =>
                account.username.toLowerCase() ===
                cleanUsername.toLowerCase()
        );

        if (exists) {
            setError("Username already exists.");
            return;
        }

        const newUser = {
            username: cleanUsername,
            password: password
        };

        users.push(newUser);

        localStorage.setItem(
            "sphereboundUsers",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "sphereboundProgress_" + cleanUsername.toLowerCase(),
            JSON.stringify([])
        );

        loginUser(newUser);
    };

    const handleLogin = (event) => {
        event.preventDefault();
        setError("");

        const users = JSON.parse(
            localStorage.getItem("sphereboundUsers") || "[]"
        );

        const account = users.find(
            item =>
                item.username.toLowerCase() ===
                    username.trim().toLowerCase() &&
                item.password === password
        );

        if (!account) {
            setError("Incorrect username or password.");
            return;
        }

        loginUser(account);
    };

    const loginUser = (account) => {
        const session = {
            username: account.username
        };

        localStorage.setItem(
            "sphereboundSession",
            JSON.stringify(session)
        );

        setUser(session);

        const saved = JSON.parse(
            localStorage.getItem(
                "sphereboundProgress_" +
                account.username.toLowerCase()
            ) || "[]"
        );

        setDiscovered(saved);
        setPassword("");
        setUsername("");
        setError("");
        setPage("home");
    };

    const logout = () => {
        localStorage.removeItem("sphereboundSession");

        setUser(null);
        setDiscovered([]);
        setSelectedObject(null);
        setMenuOpen(false);
        setPage("login");
    };

    const selectSphere = (sphere) => {
        setSelectedSphere(sphere);
        setPage("intro");
        setMenuOpen(false);
    };

    const startExploration = () => {
        setPlayerX(100);
        setSelectedObject(null);
        setPage("explore");
    };

const discoverObject = (object) => {
    setSelectedObject(object);

    setDiscovered(current => {
        if (current.includes(object.id)) {
            return current;
        }

        const updated = [...current, object.id];

        localStorage.setItem(
            accountKey,
            JSON.stringify(updated)
        );

        return updated;
    });
};

    const movePlayer = (direction) => {
        setPlayerX(current =>
            Math.max(
                20,
                Math.min(
                    current + direction * 45,
                    worldWidth - 70
                )
            )
        );
    };

    const openPage = (destination) => {
        setPage(destination);
        setMenuOpen(false);
        setExpandedDiscovery(null);
        setSelectedObject(null);
    };

    return (
        <div className="app">

            {page !== "login" && page !== "register" && (
                <header className="navbar">

                    <button
                        className="hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                    <div className="brand">
                        SPHERE<span>BOUND</span> 🌎
                    </div>

                    <div className="nav-user">
                        {user?.username}
                    </div>

                </header>
            )}

            {menuOpen && (
                <div
                    className="menu-backdrop"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {page !== "login" && page !== "register" && (
                <aside className={menuOpen ? "side-menu open" : "side-menu"}>

                    <div className="menu-profile">
                        <span>👤</span>
                        <div>
                            <h3>{user?.username}</h3>
                            <p>{rank.icon} {rank.name}</p>
                        </div>
                    </div>

                    <button onClick={() => openPage("home")}>
                        🏠 Home
                    </button>

                    <button onClick={() => openPage("profile")}>
                        👤 My Profile
                    </button>

                    <button onClick={() => openPage("discoveries")}>
                        📚 My Discoveries
                    </button>

                    <button onClick={() => openPage("about")}>
                        ℹ️ About
                    </button>

                    <div className="menu-divider" />

                    <button className="logout-button" onClick={logout}>
                        ↪ Logout
                    </button>

                </aside>
            )}

            {page === "login" && (
                <main className="auth-page">
                    <form
                        className="auth-card"
                        onSubmit={handleLogin}
                    >
                        <span className="auth-icon">🌎</span>

                        <h1>Welcome Back!</h1>
                        <p>Continue your Earth exploration journey.</p>

                        <label>Username</label>

                        <input
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />

                        {error && <p className="form-error">{error}</p>}

                        <button className="auth-submit">
                            LOGIN
                        </button>

                        <p className="auth-switch">
                            Don't have an account?

                            <button
                                type="button"
                                onClick={() => {
                                    setError("");
                                    setPage("register");
                                }}
                            >
                                Register
                            </button>
                        </p>
                    </form>
                </main>
            )}

            {page === "register" && (
                <main className="auth-page">
                    <form
                        className="auth-card"
                        onSubmit={handleRegister}
                    >
                        <span className="auth-icon">🌱</span>

                        <h1>Create Account</h1>
                        <p>Start your own discovery journey.</p>

                        <label>Username</label>

                        <input
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="Choose a username"
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="At least 8 characters"
                            required
                        />

                        {error && <p className="form-error">{error}</p>}

                        <button className="auth-submit">
                            CREATE ACCOUNT
                        </button>

                        <p className="auth-switch">
                            Already have an account?

                            <button
                                type="button"
                                onClick={() => {
                                    setError("");
                                    setPage("login");
                                }}
                            >
                                Login
                            </button>
                        </p>
                    </form>
                </main>
            )}

            {page === "home" && (
                <main className="home-page">

                    <section className="hero">
                        <span className="eyebrow">
                            YOUR PERSONAL EXPLORATION JOURNEY
                        </span>

                        <h1>Explore Earth's<br />Four Spheres</h1>

                        <p>
                            Discover the wonders of our planet.
                            Choose a sphere and start exploring!
                        </p>

                        <div className="hero-rank">
                            {rank.icon} {rank.name} · {discovered.length} discoveries
                        </div>
                    </section>

                    <section className="sphere-grid">
                        {Object.entries(sphereData).map(([key, sphere]) => (
                            <button
                                key={key}
                                className={"sphere-card " + key}
                                onClick={() => selectSphere(key)}
                            >
                                <span className="sphere-icon">
                                    {sphere.icon}
                                </span>

                                <h2>{sphere.name}</h2>

                                <span>EXPLORE →</span>
                            </button>
                        ))}
                    </section>

                </main>
            )}

            {page === "intro" && (
                <main className="intro-page">

                    <button
                        className="back-button"
                        onClick={() => setPage("home")}
                    >
                        ← Back to Spheres
                    </button>

                    <section className={"intro-card " + selectedSphere}>

                        <span className="intro-icon">
                            {currentSphere.icon}
                        </span>

                        <span className="eyebrow">
                            DISCOVER EARTH
                        </span>

                        <h1>{currentSphere.name}</h1>

                        <p>{currentSphere.description}</p>

                        <h3>What will you explore?</h3>

                        <div className="environment-list">
                            {currentSphere.environments.map((environment, index) => (
                                <span key={index}>
                                    {index + 1}. {environment.name}
                                </span>
                            ))}
                        </div>

                        <button
                            className="start-button"
                            onClick={startExploration}
                        >
                            START EXPLORATION →
                        </button>

                    </section>
                </main>
            )}

            {page === "explore" && (
                <main className="exploration-page">

                    <div className="exploration-header">
                        <div>
                            <span className="eyebrow">
                                EXPLORING {currentSphere.name.toUpperCase()}
                            </span>

                            <h1>{currentEnvironment.name}</h1>
                        </div>

                        <button
                            className="exit-button"
                            onClick={() => setPage("intro")}
                        >
                            Exit
                        </button>
                    </div>

                    <div className="environment-progress">
                        {currentSphere.environments.map((environment, index) => (
                            <div
                                key={index}
                                className={
                                    index === currentEnvironmentIndex
                                        ? "progress-step active"
                                        : index < currentEnvironmentIndex
                                        ? "progress-step completed"
                                        : "progress-step"
                                }
                            >
                                {environment.name}
                            </div>
                        ))}
                    </div>

                    <div className="game-viewport" ref={viewportRef}>

                        <div
                            className="game-world"
                            style={{
                                width: worldWidth + "px",
                                transform: "translateX(-" + cameraX + "px)"
                            }}
                        >

                            {currentSphere.environments.map(
                                (environment, environmentIndex) => (
                                    [0, 1].map(part => (
                                        <div
                                            key={environmentIndex + "-" + part}
                                            className={"scene-panel " + environment.theme}
                                            style={{
                                                width: viewportWidth + "px"
                                            }}
                                        >
                                            <div className="scene-label">
                                                {environment.name}
                                            </div>

                                            <div className="">
                                                <span className="scenery-one">
                                                    {selectedSphere === "biosphere" ? "🌲" : "⛰️"}
                                                </span>

                                                <span className="scenery-two">
                                                    {selectedSphere === "hydrosphere" ? "🌊" : "🌳"}
                                                </span>

                                                <span className="scenery-three">
                                                    {selectedSphere === "atmosphere" ? "☁️" : "🌿"}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )
                            )}

                            {currentSphere.environments.flatMap(
                                (environment, environmentIndex) =>
                                    environment.objects.map(object => (
                                        <button
                                            key={object.id}
                                            className="world-object"
                                            style={{
                                                left: (
                                                    (environmentIndex * 2 + object.part) *
                                                    viewportWidth +
                                                    (object.left / 100) * viewportWidth
                                                ) + "px",
                                                top: object.top + "px"
                                            }}
                                            onClick={() => discoverObject({
                                                ...object,
                                                sphere: currentSphere.name,
                                                environment: environment.name
                                            })}
                                        >
                                            <span>{object.icon}</span>
                                            <small>{object.name}</small>
                                            {discovered.includes(object.id) && (
                                                <i>✓</i>
                                            )}
                                        </button>
                                    ))
                            )}

                            <div className="world-foreground" />

                            <div
                                className="player"
                                style={{ left: playerX + "px" }}
                            >
                                🧑‍🚀
                            </div>

                        </div>

                        <div className="game-hint">
                            CLICK OBJECTS TO DISCOVER
                        </div>

                    </div>

                    <div className="game-controls">

                        <div className="movement-controls">
                            <button onClick={() => movePlayer(-1)}>←</button>
                            <button onClick={() => movePlayer(1)}>→</button>
                        </div>

                        <p>Use A / D or arrow keys to move.</p>

                        <span>SECTION {currentPanel + 1} / 6</span>

                    </div>

                    <div className="exploration-footer">
                        <span>
                            {currentSphere.icon} {currentSphere.name}
                        </span>

                        <span>
                            {discovered.length} objects discovered
                        </span>
                    </div>

                    {selectedObject && (
                        <div
                            className="popup-overlay"
                            onClick={() => setSelectedObject(null)}
                        >
                            <div
                                className="object-popup"
                                onClick={e => e.stopPropagation()}
                            >
                                <button
                                    className="close-popup"
                                    onClick={() => setSelectedObject(null)}
                                >
                                    ×
                                </button>

                                <span className="popup-icon">
                                    {selectedObject.icon}
                                </span>

                                <span className="eyebrow">
                                    {discovered.includes(selectedObject.id)
                                        ? "DISCOVERED"
                                        : "NEW DISCOVERY"}
                                </span>

                                <h2>{selectedObject.name}</h2>

                                <p>{selectedObject.info}</p>

                                <button
                                    className="popup-button"
                                    onClick={() => setSelectedObject(null)}
                                >
                                    CONTINUE EXPLORING
                                </button>
                            </div>
                        </div>
                    )}

                </main>
            )}

            
            {page === "discoveries" && (
                <main className="content-page">

                    <div className="page-heading">
                        <span className="eyebrow">YOUR COLLECTION</span>
                        <h1>My Discoveries 📚</h1>
                        <p>
                            Every object you discover becomes part of your collection.
                        </p>
                    </div>

                    <div className="collection-summary">
                        <strong>{discovered.length}</strong>
                        <span>Objects discovered</span>
                    </div>

                    {discoveredObjects.length === 0 ? (
                        <div className="empty-state">
                            <span>🔍</span>
                            <h2>No discoveries yet!</h2>
                            <p>
                                Explore an Earth sphere and click an object
                                to add it to your collection.
                            </p>

                            <button
                                className="start-button"
                                onClick={() => openPage("home")}
                            >
                                START EXPLORING
                            </button>
                        </div>
                    ) : (
                        <div className="discovery-categories">

                            {["Atmosphere", "Hydrosphere", "Geosphere", "Biosphere"].map(sphere => {
                                const sphereObjects = discoveredObjects.filter(
                                    object => object.sphere === sphere
                                );

                                if (sphereObjects.length === 0) {
                                    return null;
                                }

                                const environments = [...new Set(
                                    sphereObjects.map(object => object.environment)
                                )];

                                return (
                                    <section className="discovery-sphere" key={sphere}>

                                        <div className="discovery-sphere-heading">
                                            <div>
                                                <span className="eyebrow">EARTH SPHERE</span>
                                                <h2>{sphere}</h2>
                                            </div>

                                            <span className="sphere-count">
                                                {sphereObjects.length} discovered
                                            </span>
                                        </div>

                                        {environments.map(environment => {
                                            const environmentObjects = sphereObjects.filter(
                                                object => object.environment === environment
                                            );

                                            return (
                                                <div
                                                    className="discovery-environment"
                                                    key={environment}
                                                >
                                                    <h3>{environment}</h3>

                                                    <div className="discovery-grid">

                                                        {environmentObjects.map(object => (
                                                            <button
                                                                key={object.id}
                                                                className={
                                                                    expandedDiscovery === object.id
                                                                        ? "discovery-card expanded"
                                                                        : "discovery-card"
                                                                }
                                                                onClick={() =>
                                                                    setExpandedDiscovery(
                                                                        expandedDiscovery === object.id
                                                                            ? null
                                                                            : object.id
                                                                    )
                                                                }
                                                            >
                                                                <div className="discovery-card-front">
                                                                    <span>{object.icon}</span>
                                                                    <h3>{object.name}</h3>
                                                                    <small>VIEW DISCOVERY ↗</small>
                                                                </div>

                                                                {expandedDiscovery === object.id && (
                                                                    <div className="discovery-details">
                                                                        <span className="detail-tag">
                                                                            {object.sphere}
                                                                        </span>

                                                                        <p>
                                                                            <b>Environment:</b> {object.environment}
                                                                        </p>

                                                                        <h3>{object.name}</h3>

                                                                        <p>{object.info}</p>

                                                                        <small>CLICK AGAIN TO CLOSE</small>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))}

                                                    </div>
                                                </div>
                                            );
                                        })}

                                    </section>
                                );
                            })}

                        </div>
                    )}

                </main>
            )}

            {page === "profile" && (
                <main className="content-page">

                    <div className="page-heading">
                        <span className="eyebrow">YOUR EXPLORATION RECORD</span>
                        <h1>My Profile</h1>
                        <p>Track your personal learning journey.</p>
                    </div>

                    <section className="profile-card">

                        <span className="profile-avatar">👤</span>

                        <h2>{user?.username}</h2>

                        <span className="rank-icon">{rank.icon}</span>

                        <h1>{rank.name}</h1>

                        <span className="eyebrow">CURRENT EXPLORATION RANK</span>

                        <div className="profile-stats">
                            <div>
                                <strong>{discovered.length}</strong>
                                <span>Discoveries</span>
                            </div>

                            <div>
                                <strong>
                                    {new Set(discoveredObjects.map(
                                        object => object.sphereKey
                                    )).size}
                                </strong>
                                <span>Spheres explored</span>
                            </div>

                            <div>
                                <strong>
                                    {Object.keys(sphereData).length}
                                </strong>
                                <span>Available spheres</span>
                            </div>
                        </div>

                        <div className="rank-progress">

                            {rank.next ? (
                                <>
                                    <div className="progress-label">
                                        <span>Progress to {rank.next}</span>
                                        <b>{discovered.length} / {rank.target}</b>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: nextRankProgress + "%"
                                            }}
                                        />
                                    </div>

                                    <p>
                                        {rank.target - discovered.length} more
                                        discoveries to reach your next rank!
                                    </p>
                                </>
                            ) : (
                                <p>
                                    Congratulations! You've reached the highest rank!
                                </p>
                            )}

                        </div>

                    </section>

                    <section className="profile-section">
                        <h2>Exploration Progress</h2>

                        {Object.entries(sphereData).map(([key, sphere]) => {
                            const count = discoveredObjects.filter(
                                object => object.sphereKey === key
                            ).length;

                            const total = sphere.environments.reduce(
                                (sum, environment) =>
                                    sum + environment.objects.length,
                                0
                            );

                            return (
                                <div className="sphere-progress" key={key}>
                                    <div className="sphere-progress-heading">
                                        <span>
                                            {sphere.icon} {sphere.name}
                                        </span>

                                        <b>{count} / {total}</b>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: (count / total * 100) + "%"
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}

                    </section>

                </main>
            )}

            {page === "about" && (
                <main className="content-page">

                    <div className="page-heading">
                        <span className="eyebrow">GET TO KNOW US</span>
                        <h1>About SphereBound 🌎</h1>
                    </div>

                    <section className="about-card">
                        <span>🌍</span>

                        <h2>Learn. Explore. Discover.</h2>

                        <p>
                            SphereBound is an interactive educational platform
                            designed to introduce the four main spheres of
                            Earth: Atmosphere, Hydrosphere, Geosphere, and
                            Biosphere.
                        </p>

                        <p>
                            Through interactive environments, users can
                            explore different ecosystems and geological
                            features, discover interesting objects, and
                            learn more about the planet we call home.
                        </p>

                        <p>
                            Every discovery contributes to your personal
                            exploration progress and helps you achieve
                            higher ranks.
                        </p>
                    </section>

                </main>
            )}

        </div>
    );
}

export default App;
