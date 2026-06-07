import { useEffect, useState } from "react";
import "../styles/FlyingBird.css";

function FlyingBird() {
  const [active, setActive] = useState(false);
  const [top, setTop] = useState(20);

  useEffect(() => {
    function spawn() {
      const delay = 5 + Math.random() * 10;
      setTimeout(() => {
        setTop(10 + Math.random() * 30);
        setActive(true);
        setTimeout(() => setActive(false), 3000);
        spawn();
      }, delay * 1000);
    }
    spawn();
  }, []);

  return (
    <div
      className={`flying-bird ${active ? "bird-fly" : ""}`}
      style={{ top: `${top}%` }}
    >
      <div className="bird-sprite"></div>
    </div>
  );
}

export default FlyingBird;
