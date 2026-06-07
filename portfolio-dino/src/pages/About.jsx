import SkillCard from "../components/SkillCard";
import Reveal from "../components/Reveal";
import "../styles/About.css";

function About() {
  const profile = {
    name: "Abdul ' Aziz",
    age: 18,
    school: "SMA HSI BOARDING SCHOOL",
    major: "Rekayasa Perangkat Lunak",
  };

  const education = [
    { level: "SD", name: "SDIT Baitul ' Ilmi", year: "2015 - 2021" },
    { level: "SMP", name: "SMP Hajar Abyadl", year: "2021 - 2024" },
    { level: "SMA", name: "SMA HSI BOARDING SCHOOL", year: "2024 - 2026" },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "ReactJS",
    "Vite",
    "Git",
    "GitHub",
  ];

  return (
    <main className="about">
      <section className="profile">
        <h1>Tentang Saya</h1>
        <div className="profile-info">
          <p>
            <strong>Nama:</strong> {profile.name}
          </p>
          <p>
            <strong>Umur:</strong> {profile.age} tahun
          </p>
          <p>
            <strong>Sekolah:</strong> {profile.school}
          </p>
          <p>
            <strong>Jurusan:</strong> {profile.major}
          </p>
        </div>
      </section>

      <Reveal>
        <section className="education">
          <h2>Riwayat Pendidikan</h2>
          <div className="education-list">
            {education.map((edu) => (
              <div key={edu.level} className="education-item">
                <h3>{edu.level}</h3>
                <p>{edu.name}</p>
                <span>{edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="skills">
          <h2>Keahlian</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard key={skill} skill={skill} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="career-goal">
          <h2>Tujuan Karir</h2>
          <p>
            Saya memiliki minat yang besar di bidang teknologi, khususnya
            pengembangan web. Saya ingin terus belajar dan menguasai ReactJS,
            Node.js, serta teknologi modern lainnya. Tujuan saya adalah menjadi
            seorang full-stack developer yang dapat menciptakan solusi digital
            yang bermanfaat bagi masyarakat.
          </p>
        </section>
      </Reveal>
    </main>
  );
}

export default About;
