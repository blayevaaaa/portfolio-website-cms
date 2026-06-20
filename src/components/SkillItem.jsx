import { useScrollReveal } from '../hooks/useScrollReveal';

function getLevelLabel(level) {
  if (level >= 80) return 'Expert';
  if (level >= 60) return 'Advanced';
  if (level >= 40) return 'Intermediate';
  return 'Beginner';
}

export default function SkillItem({ skill }) {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className="skill-item scroll-reveal">
      <div className="skill-item__header">
        <span className="skill-item__name">{skill.name}</span>
        <span className="skill-item__level">{getLevelLabel(skill.level)}</span>
      </div>
      <div className="skill-item__bar" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
        <div className="skill-item__fill" style={{ width: `${skill.level}%` }} />
      </div>
    </div>
  );
}

export { getLevelLabel };
