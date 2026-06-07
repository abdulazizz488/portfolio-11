import { useEffect, useRef } from "react";
import "../styles/AmbientEffects.css";

function CursorTrail() {
  const trailRef = useRef([]);

  useEffect(() => {
    const trail = [];
    const MAX = 12;

    for (let i = 0; i < MAX; i++) {
      const dot = document.createElement("div");
      dot.className = "trail-dot";
      document.body.appendChild(dot);
      trail.push({ el: dot, x: 0, y: 0 });
    }

    let pos = { x: 0, y: 0 };
    let frame = 0;

    function onMove(e) {
      pos.x = e.clientX;
      pos.y = e.clientY;
    }

    function animate() {
      frame++;
      trail.forEach((t, i) => {
        const idx = frame - i * 2;
        if (idx < 0) return;
        t.el.style.left = (pos.x + (Math.random() - 0.5) * 6) + "px";
        t.el.style.top = (pos.y + (Math.random() - 0.5) * 6) + "px";
        t.el.style.opacity = Math.max(0, 1 - i / MAX) * 0.5;
      });
      requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", onMove);
    animate();

    return () => {
      document.removeEventListener("mousemove", onMove);
      trail.forEach((t) => t.el.remove());
    };
  }, []);

  return null;
}

function BackgroundParticles() {
  return (
    <div className="bg-particles" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="bg-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 12}s`,
          }}
        />
      ))}
    </div>
  );
}

export { CursorTrail, BackgroundParticles };
