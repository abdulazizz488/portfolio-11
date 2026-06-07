import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const summary = {
    totalProjects: 6,
    totalSkills: 7,
    education: "SMA HSI BOARDING SCHOOL",
    focus: "ReactJS & Web Development",
  };

  return (
    <main className="home">
      <Hero
        name="Dino Portfolio"
        status="Siswa Kelas XI"
        tagline="Belajar, Berkreasi, Berkembang"
        description="Seorang siswa SMA yang bersemangat dalam dunia pengembangan web. 
        Fokus mempelajari ReactJS dan teknologi web modern untuk membangun 
        aplikasi yang bermanfaat."
      />

      <Reveal>
        <section className="summary">
          <h2>Ringkasan Informasi</h2>
          <div className="summary-grid">
            <div className="summary-card">
              <h3>{summary.totalProjects}</h3>
              <p>Total Project</p>
            </div>
            <div className="summary-card">
              <h3>{summary.totalSkills}</h3>
              <p>Total Skill</p>
            </div>
            <div className="summary-card">
              <h3>{summary.education}</h3>
              <p>Pendidikan</p>
            </div>
            <div className="summary-card">
              <h3>{summary.focus}</h3>
              <p>Fokus Belajar Saat Ini</p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="quick-links">
          <Link to="/project" className="btn btn-primary">
            Lihat Semua Project
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Hubungi Saya
          </Link>
        </section>
      </Reveal>
    </main>
  );
}

export default Home;
