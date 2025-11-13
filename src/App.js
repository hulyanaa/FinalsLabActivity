import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="hero">
        <h1>Hi, I’m <span className="name">Juliana Bigay</span></h1>
        <p>A junior web developer building modern, responsive websites.</p>
        <a href="#projects" className="btn">View My Work</a>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I’m a junior web developer who loves creating interactive and visually appealing web
          applications using React and modern technologies.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Node.js</li>
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>My personal website showcasing my skills and work.</p>
          </div>
          <div className="project-card">
            <h3>Weather App</h3>
            <p>An app that shows live weather data using an API.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p>Email: bigayjuliana@email.com</p>
        <p>LinkedIn: linkedin.com/in/emem</p>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Juliana Bigay. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
