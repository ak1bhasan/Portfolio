import { revealRef } from '../../hooks/useReveal'
import { Achievements } from './Achievements'
import { Experience } from './Experience'
import { Skills } from './Skills'
import '../../styles/background.css'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="wrap about" tabIndex={-1}>
      <div className="background-grid">
        <div className="bio" ref={revealRef}>
          <h2 id="about-heading">About me</h2>
          <p>
            Most of my favorite problems in computer science come down to understanding why a
            system behaves the way it does. In algorithmic problem-solving, every state and
            transition can be traced directly. In machine learning, working out which signals a
            model actually relies on takes careful experimentation, and that question is what
            pulled me deeper into AI.
          </p>
          <p>
            Day to day, I solve contest problems in C++ and run machine learning experiments in
            Python. Alongside coursework, I enjoy building practical software, such as my
            educational compiler CompileCraft and backend features for ZenFlow.
          </p>
          <p>
            At DeepNet Lab, I assist with deep learning experiments and model evaluation. After
            completing my degree at Metropolitan University, I hope to pursue a fully funded,
            research-focused Master’s degree abroad, with a particular interest in multimodal AI
            and computer vision.
          </p>
        </div>
        <Experience />
      </div>
      <div className="background-extras">
        <Skills />
        <Achievements />
      </div>
    </section>
  )
}
