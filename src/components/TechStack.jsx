import { FiCode, FiLayers, FiTool } from 'react-icons/fi';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiElectron, SiGit, SiHtml5, SiJavascript, SiNetlify, SiPython,
  SiReact, SiSupabase, SiTypescript, SiVite,
} from 'react-icons/si';

const skillGroups = [
  {
    title: 'Languages', Icon: FiCode,
    skills: [
      { name: 'JavaScript', Logo: SiJavascript, color: '#f7df1e', treatment: 'javascript' },
      { name: 'TypeScript', Logo: SiTypescript, color: '#3178c6', treatment: 'typescript' },
      { name: 'Python', Logo: SiPython, color: '#3776ab' },
      { name: 'HTML', Logo: SiHtml5, color: '#e34f26', treatment: 'html' },
      { name: 'CSS', Logo: FaCss3Alt, color: '#1572b6', treatment: 'css' },
    ],
  },
  {
    title: 'Frameworks & Libraries', Icon: FiLayers,
    skills: [
      { name: 'React', Logo: SiReact, color: '#61dafb', treatment: 'dark-backing' },
      { name: 'Electron', Logo: SiElectron, color: '#47848f', treatment: 'electron' },
    ],
  },
  {
    title: 'Tools & Platforms', Icon: FiTool,
    skills: [
      { name: 'Git', Logo: SiGit, color: '#f05032', treatment: 'git' },
      { name: 'Vite', Logo: SiVite, color: '#646cff' },
      { name: 'Supabase', Logo: SiSupabase, color: '#3ecf8e', treatment: 'dark-backing' },
      { name: 'Netlify', Logo: SiNetlify, color: '#05bdba', treatment: 'dark-backing' },
    ],
  },
];

export default function TechStack() {
  return (
    <div className="technologies">
      <h3>What I work with</h3>
      <dl>
        {skillGroups.map(({ title, skills, Icon }) => (
          <div className="skill-group" key={title}>
            <dt><Icon aria-hidden="true" />{title}</dt>
            <dd>
              <ul className="skill-list" role="list">
                {skills.map(({ name, Logo, color, treatment }) => (
                  <li key={name} style={{ '--logo-color': color }}>
                    <Logo aria-hidden="true" data-logo-treatment={treatment} />{name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
