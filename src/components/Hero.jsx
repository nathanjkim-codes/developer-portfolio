import "../styles/Hero.css";
import profileImage from "../assets/profile.png";

export function Hero() {
  return (
    <section className="site-hero">
      <div className="hero-content">
        <p className="role">FRONTEND / FULL-STACK DEVELOPER</p>
        <h1 className="name">Hi, I'm Jung Hwan (Nathan) Kim.</h1>
        <p className="description">
          I build thoughtful web applications that solve real-world problems.
        </p>
        <a href="#work" className="view-my-work">
          View My Work
        </a>
        <a href="#contact" className="contact">
          Contact
        </a>
      </div>

      <div className="hero-image">
        <img src={profileImage} alt="profile-photo" className="profile-photo" />
      </div>

      <a href="#work" className="scroll-explore">
        <span className="scroll-arrow">↓</span>
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}
