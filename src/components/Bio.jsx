import TechStack from './TechStack';

export default function Bio() {
  return (
    <section className="content-section about-layout" id="about" aria-labelledby="about-heading">
      <div className="bio">
        <h2 id="about-heading">About me.</h2>
        <div className="bio-copy">
          <p>I'm Habeeb, a software developer with an interest in design, productivity and automation. I enjoy turning ideas into practical applications and figuring out how things work along the way.</p>
          <p>I started with building websites and gradually moved into developing web and desktop applications that solve everyday problems.</p>
          <p>Outside of coding, I enjoy exploring new technologies, experimenting with automation and discovering better ways to organise my everyday life.</p>
        </div>
      </div>
      <TechStack />
    </section>
  );
}
