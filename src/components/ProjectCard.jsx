import TagList from "./TagList.jsx";

export default function ProjectCard({ name, badge, description, tech, link, linkText = "View on GitHub" }) {
  return (
    <article className="card project">
      <h3>{name}</h3>
      {badge && <span className="badge">{badge}</span>}
      <p>{description}</p>
      <TagList items={tech} />
      <a href={link} target="_blank" rel="noopener">{linkText} →</a>
    </article>
  );
}
