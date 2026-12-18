import { person } from './data.js';
import Icon from './Icon.jsx';

export default function Landing() {
  return (
    <main className="landing">
      <img className="landing-photo" src={person.photo} alt={`Photo of ${person.name}`} width="140" height="140" />
      <h1>{person.name}</h1>
      <p className="meta">{person.location}</p>
      <nav className="cards" aria-label="Choose a CV">
        <a className="card" href="/dev/">
          <Icon name="code" size={36} />
          <strong>Software Engineer</strong>
          <span>Full-stack web apps, REST APIs and system integrations</span>
        </a>
        <a className="card" href="/devops/">
          <Icon name="server" size={36} />
          <strong>DevOps Engineer</strong>
          <span>Linux, private cloud, containers and CI/CD</span>
        </a>
      </nav>
      <p className="links">
        <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </main>
  );
}
