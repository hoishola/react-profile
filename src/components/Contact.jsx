import { FiArrowUpRight } from 'react-icons/fi';

const email = 'hoishola973@gmail.com';
const emailLink = `mailto:${email}`;

export default function Contact() {
  return (
    <section className="content-section contact" id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">
        <a href={emailLink}>
          Get in touch <FiArrowUpRight aria-hidden="true" />
        </a>
      </h2>
      <a className="contact-email" href={emailLink}>{email}</a>
    </section>
  );
}
