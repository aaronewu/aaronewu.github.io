import Link from 'next/link'
import PaperLayout from '../components/PaperLayout'
import {
  educationEntries,
  experienceEntries,
  publications,
  selectedWork
} from '../components/portfolio-data'

function MiniNanoSamDiagram() {
  return (
    <div className="work-thumb-diagram" aria-label="NanoSAM OAK-D edge perception schematic">
      <svg
        viewBox="0 0 156 96"
        width="156"
        height="96"
        role="img"
        aria-label="OAK-D Stereo RGB-D to YOLO to NanoSAM TensorRT to ROS 2 pipeline"
      >
        <g
          fill="#f7f7f4"
          stroke="#111111"
          strokeWidth="1"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.2"
          textAnchor="middle"
        >
          <rect x="20" y="4" width="116" height="16" />
          <text x="78" y="14.8" fill="#111111" stroke="none">
            OAK-D Stereo RGB-D
          </text>
          <line x1="78" y1="20" x2="78" y2="28" />

          <rect x="20" y="28" width="116" height="16" />
          <text x="78" y="38.8" fill="#111111" stroke="none">
            YOLO Prompts (CUDA)
          </text>
          <line x1="78" y1="44" x2="78" y2="52" />

          <rect x="20" y="52" width="116" height="16" />
          <text x="78" y="62.8" fill="#111111" stroke="none">
            NanoSAM (TensorRT)
          </text>
          <line x1="78" y1="68" x2="78" y2="76" />

          <rect x="20" y="76" width="116" height="16" />
          <text x="78" y="86.8" fill="#111111" stroke="none">
            ROS 2 + Foxglove
          </text>
        </g>
      </svg>
    </div>
  )
}

function MiniRosDiagram() {
  return (
    <div className="work-thumb-diagram" aria-label="ROS 2 containerized pipeline schematic">
      <svg
        viewBox="0 0 156 96"
        width="156"
        height="96"
        role="img"
        aria-label="Sensors to Perception to Navigation to Control pipeline"
      >
        <g
          fill="#f7f7f4"
          stroke="#111111"
          strokeWidth="1"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          textAnchor="middle"
        >
          <rect x="26" y="4" width="104" height="16" />
          <text x="78" y="14.8" fill="#111111" stroke="none">
            Sensors / Drivers
          </text>
          <line x1="78" y1="20" x2="78" y2="28" />

          <rect x="26" y="28" width="104" height="16" />
          <text x="78" y="38.8" fill="#111111" stroke="none">
            Perception / Fusion
          </text>
          <line x1="78" y1="44" x2="78" y2="52" />

          <rect x="26" y="52" width="104" height="16" />
          <text x="78" y="62.8" fill="#111111" stroke="none">
            Navigation (ROS 2)
          </text>
          <line x1="78" y1="68" x2="78" y2="76" />

          <rect x="26" y="76" width="104" height="16" />
          <text x="78" y="86.8" fill="#111111" stroke="none">
            HIL / Actuation
          </text>
        </g>
      </svg>
    </div>
  )
}

export default function HomePage() {
  return (
    <PaperLayout
      isHome
      description="Aaron E. Wu is a Ph.D. student in Robotics at Georgia Tech working on autonomous systems, state estimation, real-time perception, and sim-to-real transfer."
    >
      <header className="paper-header">
        <div>
          <h1 className="paper-name">Aaron E. Wu</h1>
          <p className="paper-affiliation">
            Ph.D. Student in Robotics · Georgia Institute of Technology
          </p>
          <p className="paper-bio">
            I am a robotics researcher at Georgia Tech working on autonomous systems,
            state estimation, real-time perception on edge compute, and sim-to-real
            deployment for physical robots. My work spans multi-domain field testbeds
            in the Aerospace Systems Design Lab (ASDL), ocean localization at UC San
            Diego Scripps, and high-throughput phased-array automation at SpaceX.
          </p>
          <div className="paper-links">
            <a
              href="/resume/Aaron_Wu_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              [CV / Resume]
            </a>
            <a href="mailto:aewu@gatech.edu">[aewu@gatech.edu]</a>
            <a
              href="https://github.com/aaronewu"
              target="_blank"
              rel="noopener noreferrer"
            >
              [GitHub]
            </a>
            <a
              href="https://www.linkedin.com/in/aewu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              [LinkedIn]
            </a>
            <a
              href="https://hub.docker.com/repositories/aaron2002wu"
              target="_blank"
              rel="noopener noreferrer"
            >
              [Docker Hub]
            </a>
            <a
              href="https://github.gatech.edu/awu335"
              target="_blank"
              rel="noopener noreferrer"
            >
              [GT GitHub]
            </a>
          </div>
        </div>

        <img
          src="/images/profile/profile.jpeg"
          alt="Aaron E. Wu"
          className="paper-portrait"
        />
      </header>

      <nav className="paper-jumpnav" aria-label="Page sections">
        <a href="#work">Selected Work</a>
        <span className="paper-sep">·</span>
        <a href="#publications">Publications</a>
        <span className="paper-sep">·</span>
        <a href="#experience">Experience</a>
        <span className="paper-sep">·</span>
        <a href="#education">Education</a>
        <span className="paper-sep">·</span>
        <Link href="/projects">All Projects →</Link>
      </nav>

      <section id="work" className="paper-section">
        <h2>Selected Work</h2>
        <div className="work-list">
          {selectedWork.map((item) => (
            <article key={item.slug} className="work-row">
              <Link href={`/projects/${item.slug}`} className="work-thumb">
                {item.diagram === 'nanosam-oak' ? (
                  <MiniNanoSamDiagram />
                ) : item.diagram === 'ros2-stack' ? (
                  <MiniRosDiagram />
                ) : (
                  <img src={item.image} alt={item.imageAlt} />
                )}
              </Link>
              <div>
                <h3 className="work-title">
                  <Link href={`/projects/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="work-meta">{item.meta}</p>
                <p className="work-summary">{item.summary}</p>
                <div className="inline-links">
                  {item.links.map((link) =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        [{link.label}]
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href}>
                        [{link.label}]
                      </Link>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="publications" className="paper-section">
        <h2>Publications</h2>
        <ul className="pub-list">
          {publications.map((pub) => (
            <li key={pub.title} className="pub-item">
              <span className="pub-title">{pub.title}.</span>{' '}
              <span className="pub-authors">
                {pub.authorsBefore}
                <span className="pub-me">{pub.me}</span>
                {pub.authorsAfter}
              </span>{' '}
              <span className="pub-venue">{pub.venue}.</span>
              <span className="pub-actions">
                {pub.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      [{link.label}]
                    </a>
                  ) : (
                    <Link key={link.href} href={link.href}>
                      [{link.label}]
                    </Link>
                  )
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="paper-section">
        <h2>Experience</h2>
        <table className="booktabs">
          <thead>
            <tr>
              <th>Period</th>
              <th>Role &amp; Technical Scope</th>
              <th style={{ textAlign: 'right', paddingRight: 0 }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {experienceEntries.map((entry) => (
              <tr key={`${entry.period}-${entry.org}`}>
                <td className="col-period">{entry.period}</td>
                <td>
                  <span className="entry-head">{entry.role}</span>{' '}
                  <span className="entry-org">— {entry.org}</span>
                  <p className="entry-detail">{entry.detail}</p>
                </td>
                <td className="col-links">
                  {entry.link ? <Link href={entry.link}>[notes]</Link> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="education" className="paper-section">
        <h2>Education</h2>
        <table className="booktabs">
          <thead>
            <tr>
              <th>Period</th>
              <th>Degree &amp; Focus</th>
            </tr>
          </thead>
          <tbody>
            {educationEntries.map((edu) => (
              <tr key={edu.degree}>
                <td className="col-period">{edu.period}</td>
                <td>
                  <span className="entry-head">{edu.degree}</span>{' '}
                  <span className="entry-org">— {edu.institution}</span>
                  <p className="entry-detail">{edu.detail}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PaperLayout>
  )
}
