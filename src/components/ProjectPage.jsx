import { useEffect } from 'react';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { projectPath } from '../data/projects';
import ExternalLink from './ExternalLink';
import { ProjectLogo, ProjectScreenshot } from './ProjectMedia';
import './ProjectPage.css';

export default function ProjectPage({ project, nextProject }) {
  const { id, title, description, logo, screenshot, website, overview, features, stack } = project;

  useEffect(() => {
    document.title = `${title} | Habeeb Ishola`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', overview);
  }, [title, overview]);

  return (
    <main className="container project-page">
      <a className="project-back text-link" href="/#work">
        <FiArrowLeft aria-hidden="true" /> Back to projects
      </a>
      <article aria-labelledby="project-title">
        <header className={`project-page-heading project-page-heading--${id}`}>
          <ProjectLogo logo={logo} />
          <div>
            <h1 id="project-title">{title}</h1>
            <p>{description}</p>
          </div>
        </header>
        <ProjectScreenshot screenshot={screenshot} title={title} />
        <div className="project-page-details">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading">Overview</h2>
            <p>{overview}</p>
            {website && <ExternalLink className="text-link project-website" href={website}>Visit website</ExternalLink>}
          </section>
          <section aria-labelledby="features-heading">
            <h2 id="features-heading">Key features</h2>
            <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>
          <section aria-labelledby="project-stack-heading">
            <h2 id="project-stack-heading">Technology stack</h2>
            <ul className="project-stack" role="list">
              {stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        </div>
      </article>
      <nav className="project-next" aria-label="Next project">
        <a href={projectPath(nextProject.id)}>
          <span>Next project</span>
          <strong>{nextProject.title}<FiArrowUpRight aria-hidden="true" /></strong>
        </a>
      </nav>
    </main>
  );
}
