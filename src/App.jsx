import Header from './components/Header';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Projects from './components/Projects';
import ProjectPage from './components/ProjectPage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { projectPath, selectedWork } from './data/projects';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  const projectIndex = selectedWork.findIndex(({ id }) => path === projectPath(id));

  if (projectIndex !== -1) {
    return (
      <ProjectPage
        project={selectedWork[projectIndex]}
        nextProject={selectedWork[(projectIndex + 1) % selectedWork.length]}
      />
    );
  }

  return (
    <div className="container" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Bio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
