import { revealRef, revealStyle } from '../../hooks/useReveal'
import '../../styles/research.css'

export function Research() {
  return (
    <section id="research" className="research" aria-labelledby="research-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="research-lead">
          <div className="research-copy" ref={revealRef}>
            <p className="kicker">Research in progress · DeepNet Lab</p>
            <h2 id="research-heading">Wheat plant disease classification</h2>
            <p>
              In my ongoing undergraduate research at DeepNet Lab, I’m studying how convolutional
              neural networks classify diseases in wheat leaf images. I want to understand whether
              a model learns actual visual signs of disease on the leaf or relies on shortcuts in
              the background.
            </p>
          </div>
          <figure className="research-figure" ref={revealRef} style={revealStyle(80)}>
            <img
              src="/images/wheat-pipeline.svg"
              loading="lazy"
              decoding="async"
              width={500}
              height={320}
              alt="Conceptual CNN pipeline comparing leaf lesion cues against background shortcut clues"
            />
            <figcaption className="research-caption">
              Conceptual illustration of the ongoing study at DeepNet Lab. No experimental metrics are shown.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
