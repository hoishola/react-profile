import { selectedWork, styleMate } from '../data/projects';
import ExternalLink from './ExternalLink';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <>
      <section id="work" aria-labelledby="work-heading">
        <h2 className="section-title" id="work-heading">Selected Work</h2>
        <div className="project-list">
          {selectedWork.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
      <section className="content-section" aria-labelledby="other-heading">
        <h2 className="section-title" id="other-heading">Other Projects</h2>
        <article className="project-row">
          <h3>{styleMate.title}</h3>
          <div className="project-row-copy">
            <p>{styleMate.description}</p>
            <p className="stack">{styleMate.stack.join(' / ')}</p>
          </div>
          <div className="project-row-links">
            <ExternalLink className="text-link" href={styleMate.live}>
              Visit site<span className="visually-hidden"> for StyleMate</span>
            </ExternalLink>
            <ExternalLink className="text-link" href={styleMate.github}>
              Source<span className="visually-hidden"> for StyleMate</span>
            </ExternalLink>
          </div>
        </article>
      </section>
    </>
  );
}
