import { FiArrowUpRight } from 'react-icons/fi';
import { projectPath } from '../data/projects';
import { ProjectLogo, ProjectPreview } from './ProjectMedia';

export default function ProjectCard({ project }) {
  const { id, title, description, logo, screenshot } = project;
  return (
    <article className={`showcase showcase--${id}`} aria-labelledby={`${id}-title`}>
      <header className="showcase-header">
        <ProjectLogo logo={logo} />
        <div>
          <h3 id={`${id}-title`}>
            <a className="showcase-link" href={projectPath(id)}>
              {title}<FiArrowUpRight aria-hidden="true" />
            </a>
          </h3>
          <p>{description}</p>
        </div>
      </header>
      <ProjectPreview screenshot={screenshot} />
    </article>
  );
}
