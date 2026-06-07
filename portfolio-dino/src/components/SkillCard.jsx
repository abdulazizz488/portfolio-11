import "../styles/SkillCard.css";

function SkillCard({ skill }) {
  return (
    <div className="skill-card">
      <span className="skill-name">{skill}</span>
    </div>
  );
}

export default SkillCard;
