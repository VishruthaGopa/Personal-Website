const links = ["Home", "About", "Skills", "Education", "Experience", "Projects", "Resume"];

export default function Navbar() {
  return (
    <nav>
      <ul>
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
