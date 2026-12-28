import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home">
      <p className="accent">Hi, my name is</p>
      <h1>Vishrutha Gopa</h1>
      <p className="lead">
        Computer Science student at Carleton University, specializing in Machine Learning and AI.
        Currently an AI Software Developer at Ciena.
      </p>
      <div className="buttons">
        <a className="btn solid" href="https://linkedin.com/in/vishrutha-gopa" target="_blank" rel="noopener">
          <FaLinkedin /> LinkedIn
        </a>
        <a className="btn" href="https://github.com/VishruthaGopa" target="_blank" rel="noopener">
          <FaGithub /> GitHub
        </a>
        <a className="btn" href="mailto:vishrutha.gopa@gmail.com">
          <FaEnvelope /> Email
        </a>
      </div>
    </section>
  );
}
