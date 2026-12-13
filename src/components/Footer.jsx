import ExternalLink from './ExternalLink';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Habeeb Ishola</p>
      <div className="footer-links">
        <ExternalLink className="text-link" href="https://github.com/hoishola">GitHub</ExternalLink>
        <ExternalLink className="text-link" href="https://www.linkedin.com/in/hoishola/">LinkedIn</ExternalLink>
        <ExternalLink className="text-link" href="/Resumeishola.pdf">Résumé</ExternalLink>
      </div>
    </footer>
  );
}
