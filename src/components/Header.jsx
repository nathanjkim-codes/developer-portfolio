import "../styles/Header.css";

export function Header() {
  return (
    <header className="site-header">
      <div className="logo">
        <a href="#top">Jung Hwan Kim</a>
      </div>

      <nav className="nav-menu">
        <ul>
          <li className="nav-item">
            <a href="#work">Work</a>
          </li>
          <li className="nav-item">
            <a href="#skills">Skills</a>
          </li>
          <li className="nav-item">
            <a href="#about">About</a>
          </li>
          <li className="nav-item">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn"
            >
              Resume ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
