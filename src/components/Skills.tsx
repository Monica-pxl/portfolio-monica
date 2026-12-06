import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Skills.css';

interface SkillGroup {
  categoryKey: number;
  icon: string;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    categoryKey: 0,
    icon: 'bi-code-slash',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'PHP'],
  },
  {
    categoryKey: 1,
    icon: 'bi-window',
    skills: ['HTML', 'CSS', 'Angular', 'React', 'Bootstrap', 'Twig'],
  },
  {
    categoryKey: 2,
    icon: 'bi-boxes',
    skills: ['Node.js', 'Express.js', 'APIs REST', 'Mongoose', 'Socket.IO', 'JWT', 'Symfony', 'Doctrine ORM'],
  },
  {
    categoryKey: 3,
    icon: 'bi-database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    categoryKey: 5,
    icon: 'bi-cloud-arrow-up',
    skills: ['Vercel', 'Render', 'Neon'],
  },
  {
    categoryKey: 4,
    icon: 'bi-tools',
    skills: ['Git', 'GitHub', 'Postman', 'Jira', 'VS Code', 'IntelliJ IDEA', 'Visual Studio', 'WordPress', 'Canva', 'XAMPP', 'MySQL Workbench', 'Composer', 'Prisma'],
  },
];

export default function Skills() {
  const { language } = useLanguage();
  const t = translations[language].skills;

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            {t.title} <span>{t.titleSpan}</span>
          </h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="skill-groups">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.categoryKey}
              className="skill-group glass-card"
              data-category-key={group.categoryKey}
            >
              <div className="skill-group__header">
                <span className="skill-group__icon" aria-hidden="true">
                  <i className={`bi ${group.icon}`} />
                </span>
                <h3 className="skill-group__title">{t.categories[group.categoryKey]}</h3>
              </div>
              <div className="skill-group__pills">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
