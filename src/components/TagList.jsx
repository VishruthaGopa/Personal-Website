import { icons } from "../data/skills.js";

export default function TagList({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>
          {icons[item] && <img src={`${import.meta.env.BASE_URL}icons/${icons[item]}.svg`} alt="" />}
          {item}
        </li>
      ))}
    </ul>
  );
}
