// Section bodies shared by the menu panels and the list view. Headings come from the caller.
import { education, experience, languages, person, pick, roles, skills } from './data.js';
import { duration, formatPeriod } from './dates.js';
import Gallery from './Gallery.jsx';

export function About({ role }) {
  return (
    <>
      <div className="about">
        <img src={person.photo} alt={`Photo of ${person.name}`} width="180" height="240" />
        <div>
          <p className="headline">{roles[role].headline}</p>
          <p className="meta">{person.location}</p>
          <p>{roles[role].summary}</p>
          <p className="links">
            <a className="pill" href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="pill" href={person.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </p>
        </div>
      </div>
      <section className="about-sub">
        <h3>Education</h3>
        <Education heading="h4" />
      </section>
      <section className="about-sub">
        <h3>Languages</h3>
        <Languages />
      </section>
    </>
  );
}

export function Experience({ role }) {
  return (
    <ol className="jobs">
      {experience.map((job) => (
        <li key={job.title + job.start} className="job">
          <h3>{job.title}</h3>
          <p className="meta">
            {job.company} · <span className="nowrap">{formatPeriod(job.start, job.end)}</span> · <span className="nowrap">{duration(job.start, job.end)}</span>
          </p>
          <ul>
            {pick(job.bullets, role).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Skills({ role }) {
  return (
    <div className="skills">
      {skills[role].map((s) => (
        <div key={s.group}>
          <h3>{s.group}</h3>
          <ul>
            {s.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// heading: the degree's heading level, one below whatever section holds it.
export function Education({ heading: H = 'h3' }) {
  return (
    <div className="edu">
      <img className="edu-logo" src={education.logo} alt={`${education.school} logo`} width="88" height="88" />
      <div>
        <H className="degree">{education.degree}</H>
        <p className="meta">{education.local}</p>
        <p className="meta">
          {education.school} · <span className="nowrap">{education.period}</span>
        </p>
        <p>GPA: {education.gpa}</p>
      </div>
    </div>
  );
}

export function Languages() {
  return (
    <ul className="langs">
      {languages.map((l) => (
        <li key={l.name}>
          <strong>{l.name}</strong> — {l.level}
        </li>
      ))}
    </ul>
  );
}

export function Project({ project, role, keys = false }) {
  return (
    <div className="project">
      <Gallery shots={project.shots} keys={keys} />
      {project.url && (
        <p>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.url.replace('https://', '')}
          </a>
        </p>
      )}
      <ul className="chips">
        {project.tech.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>
      <ul>
        {pick(project.bullets, role).map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
