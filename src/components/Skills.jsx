import Section from "./Section.jsx";
import TagList from "./TagList.jsx";
import { skills } from "../data/skills.js";

export default function Skills() {
  return (
    <Section id="skills" title="Technologies & Tools">
      <div className="grid">
        {Object.entries(skills).map(([group, items]) => (
          <div className="card" key={group}>
            <h3>{group}</h3>
            <TagList items={items} />
          </div>
        ))}
      </div>
    </Section>
  );
}
