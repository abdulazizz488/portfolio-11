import { Link } from "react-router-dom";
import "../styles/Hero.css";

function Hero({ name, status, tagline, description }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-name">{name}</h1>
        <p className="hero-status">{status}</p>
        <p className="hero-tagline">{tagline}</p>
        <p className="hero-description">{description}</p>
        <div className="hero-actions">
          <Link to="/project" className="btn btn-primary">
            Lihat Project
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Hubungi Saya
          </Link>
        </div>
      </div>

      <div className="hero-f1"></div>
      <div className="hero-cloud hero-cloud-1"></div>
      <div className="hero-cloud hero-cloud-2"></div>
      <div className="hero-cactus hero-cactus-1"></div>
      <div className="hero-cactus hero-cactus-2"></div>
    </section>
  );
}

export default Hero;
