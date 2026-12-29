import ThemeToggle from "./ThemeToggle.jsx";

const links = ["Home", "About", "Skills", "Education", "Experience", "Projects", "Resume"];

export default function Navbar() {
  return (
    <nav>
      <a className="logo" href="#home">Vishrutha Gopa</a>
      <ul>
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}
