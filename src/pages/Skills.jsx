import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { useSkeletonDelay } from '../hooks/useSkeletonDelay';
import SkillItem from '../components/SkillItem';
import { SkeletonSkill } from '../components/Skeleton';

export default function Skills() {
  usePageTitle('Skills');
  const { skills } = useAppContext();
  const loading = useSkeletonDelay(600);

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>Skills</h1>
          <p>Tools and disciplines I use to bring ideas to life.</p>
        </header>

        <div className="skills-grid">
          {loading
            ? Array.from({ length: 6 }, (_, i) => <SkeletonSkill key={i} />)
            : skills.map((skill) => <SkillItem key={skill.id} skill={skill} />)}
        </div>

        {!loading && skills.length === 0 && (
          <p className="empty-state">No skills listed yet.</p>
        )}
      </div>
    </section>
  );
}
