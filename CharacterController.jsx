import React, { useEffect, useRef, useState } from "react";

function CharacterController({ position }) {
  const previousPosition = useRef(position);
  const [isRunning, setIsRunning] = useState(false);
  const [facing, setFacing] = useState("right");

  useEffect(() => {
    if (position === previousPosition.current) return undefined;

    setFacing(position > previousPosition.current ? "right" : "left");
    previousPosition.current = position;
    setIsRunning(true);

    const timer = window.setTimeout(() => setIsRunning(false), 260);
    return () => window.clearTimeout(timer);
  }, [position]);

  return (
    <div
      className={isRunning ? "character running" : "character"}
      style={{ left: `${position}%` }}
    >
      <img
        src={`${process.env.PUBLIC_URL}/assets/character.png`}
        alt="Player character"
        style={{ transform: `scaleX(${facing === "left" ? -1 : 1})` }}
      />
    </div>
  );
}

export default CharacterController;
