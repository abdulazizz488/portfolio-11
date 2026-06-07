import { useEffect, useState } from "react";
import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    let count = +localStorage.getItem("visitorCount") || 0;
    if (!sessionStorage.getItem("visited")) {
      count++;
      localStorage.setItem("visitorCount", count);
      sessionStorage.setItem("visited", "true");
    }
    setVisitorCount(count);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h4>Portfolio Dino</h4>
          <p>Personal portfolio website built with ReactJS.</p>
        </div>

        <div className="footer-social">
          <h4>Social Media</h4>
          <div className="social-links">
            <a href="#" className="social-link">
              GitHub
            </a>
            <a href="#" className="social-link">
              LinkedIn
            </a>
            <a href="#" className="social-link">
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-copyright">
          <p>&copy; {currentYear} Portfolio Dino. All rights reserved.</p>
          <p className="footer-visitor">Pengunjung: {visitorCount}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
