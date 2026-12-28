import Section from "./Section.jsx";
import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <div className="item" key={`${job.role}-${job.company}`}>
          <h3>
            {job.role} <span className="accent">@ {job.company}</span>
          </h3>
          <p className="meta">{job.details}</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {job.link && (
            <a href={job.link} target="_blank" rel="noopener">{job.linkText} →</a>
          )}
        </div>
      ))}
    </Section>
  );
}
