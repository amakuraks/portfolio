import { person, projectsFor, roles } from './data.js';
import { Education, Experience, Languages, Project, Skills } from './sections.jsx';

// The whole CV as one scrolling page. Also the print layout.
export default function ListView({ role, hidden }) {
  return (
    <main className={hidden ? 'list screen-hidden' : 'list'}>
      <header className="list-head">
        <img src={person.photo} alt={`Photo of ${person.name}`} width="120" height="160" />
        <div>
          <h1>{person.name}</h1>
          <p className="headline">{roles[role].headline}</p>
          <p className="meta">{person.location}</p>
          <p className="links">
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </div>
      </header>
      <section>
        <h2>About</h2>
        <p>{roles[role].summary}</p>
      </section>
      <section>
        <h2>Work Experience</h2>
        <Experience role={role} />
      </section>
      <section>
        <h2>Selected Projects</h2>
        {projectsFor(role).map((p) => (
          <article key={p.slug} className="list-project">
            <h3>{p.name}</h3>
            <Project project={p} role={role} />
          </article>
        ))}
      </section>
      <section>
        <h2>Technical Skills</h2>
        <Skills role={role} />
      </section>
      <section>
        <h2>Education</h2>
        <Education />
      </section>
      <section>
        <h2>Languages</h2>
        <Languages />
      </section>
    </main>
  );
}
