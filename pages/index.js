import Link from 'next/link'
import PaperLayout from '../components/PaperLayout'
import {
  backgroundSummary,
  enablingTooling,
  fieldShowcase,
  publications
} from '../components/portfolio-data'

function IconResume() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  )
}

function IconScholar() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  )
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  )
}

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.51v-1.78c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.26-.47-1.34.1-2.78 0 0 .88-.28 2.89 1.08a10.1 10.1 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.44.22 2.52.11 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.96v2.9c0 .28.19.62.72.51A10.51 10.51 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5z" />
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.57a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.77h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2v4.26h-2.67V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.52-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72z" />
    </svg>
  )
}

function IconDocker() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M13.98 11.08h2.12v-2.1h-2.12v2.1zm-2.92 0h2.12v-2.1h-2.12v2.1zm-2.92 0h2.12v-2.1H8.14v2.1zm-2.92 0h2.12v-2.1H5.22v2.1zm2.92-2.9h2.12v-2.1H8.14v2.1zm2.92 0h2.12v-2.1h-2.12v2.1zm2.92 0h2.12v-2.1h-2.12v2.1zm-2.92-2.9h2.12v-2.1h-2.12v2.1zm10.67 6.32c-.47-.32-1.54-.43-2.37-.27-.11-.82-.57-1.53-1.4-2.17l-.28-.21-.21.28c-.44.58-.63 1.54-.56 2.34.04.41.18.88.45 1.26-.31.18-.92.42-1.73.41H2.02l-.05.3c-.15 1.13-.04 2.27.32 3.32.42 1.2 1.07 2.08 1.94 2.63 1.03.65 2.41.98 4.09.98.81 0 1.63-.08 2.43-.25 1.03-.21 2.01-.6 2.89-1.15.86-.53 1.59-1.22 2.18-2.04 1.07-1.47 1.65-3.13 1.93-4.61h.17c1.05 0 1.7-.42 2.06-.78.24-.24.43-.53.54-.85l.09-.27-.23-.16z" />
    </svg>
  )
}

function InlineCite({ nums }) {
  if (!nums?.length) return null
  return (
    <span className="cite-ref" aria-label={`Publications ${nums.join(', ')}`}>
      {' ['}
      {nums.map((n, i) => (
        <span key={n}>
          {i > 0 ? ', ' : ''}
          <a href={`#pub-${n}`}>{n}</a>
        </span>
      ))}
      {']'}
    </span>
  )
}

export default function HomePage() {
  return (
    <PaperLayout
      isHome
      description="Aaron E. Wu is a Ph.D. student in Robotics at Georgia Tech interested in multi-robot mapping for mobile robots, controls, wireless networking, and outdoor field deployment."
    >
      <nav className="paper-jumpnav" aria-label="Page sections">
        <a href="#projects">Ongoing Projects</a>
        <span className="paper-sep">·</span>
        <a href="#publications">Publications</a>
        <span className="paper-sep">·</span>
        <a href="#background">Background</a>
        <span className="paper-sep">·</span>
        <Link href="/projects">All Projects →</Link>
      </nav>

      <header className="paper-header">
        <div>
          <h1 className="paper-name">Aaron E. Wu</h1>
          <p className="paper-affiliation">
            Ph.D. Student in Robotics · Georgia Institute of Technology
          </p>

          <div className="paper-links" aria-label="Profile links">
            <a
              href="/resume/Aaron_Wu_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="paper-link-labeled"
            >
              <IconResume />
              <span>Resume</span>
            </a>
            <a
              href="https://scholar.google.com/citations?user=Pmw0A3cAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="paper-link-labeled"
            >
              <IconScholar />
              <span>Google Scholar</span>
            </a>
            <a
              href="mailto:aewu@gatech.edu"
              title="aewu@gatech.edu"
              className="paper-link-labeled"
            >
              <IconEmail />
              <span>Email</span>
            </a>
            <span className="paper-link-group">
              <a
                href="https://github.com/aaronewu"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub — github.com/aaronewu"
                className="paper-link-labeled"
              >
                <IconGitHub />
                <span>GitHub</span>
              </a>
              <span className="paper-link-sub">
                (
                <a
                  href="https://github.gatech.edu/awu335"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Georgia Tech Enterprise GitHub — github.gatech.edu/awu335"
                >
                  GT
                </a>
                )
              </span>
            </span>
            <a
              href="https://www.linkedin.com/in/aewu/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn — linkedin.com/in/aewu"
              className="paper-link-labeled"
            >
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://hub.docker.com/repositories/aaron2002wu"
              target="_blank"
              rel="noopener noreferrer"
              title="Docker Hub — aaron2002wu"
              className="paper-link-labeled"
            >
              <IconDocker />
              <span>Docker Hub</span>
            </a>
          </div>

          <p className="paper-bio">
            I am a Ph.D. student in Robotics at Georgia Tech interested in multi-robot
            mapping for mobile robots, with a background in controls and networking,
            including antennas and phased arrays. I think reliable outdoor multi-robot
            deployment depends heavily on the underlying controls and communication
            infrastructure, where radio and acoustic links, onboard compute, and
            hardware integration often set the real limits. On the research side, I am
            interested in graph-based map representations that can be optimized with
            factor graphs and used directly by learned world models. In the Aerospace
            Systems Design Lab (ASDL), I work on multi-domain field testbeds, low-cost
            surface-vehicle fleets, and a hands-on program for students learning core
            roboticist skills, building supporting edge-perception and agentic tooling
            along the way. Outside of Georgia Tech, I have conducted marine field
            research through an ONR REU at UC San Diego’s Scripps Institution of
            Oceanography and built validation testbeds at SpaceX Starshield supporting
            vertically integrated phased-array design, manufacturing, and testing to
            make deployment lower-cost and more practical.
          </p>
        </div>

        <img
          src="/images/profile/profile.jpeg"
          alt="Aaron E. Wu"
          className="paper-portrait"
        />
      </header>

      <section id="projects" className="paper-section">
        <h2>Ongoing Projects</h2>
        <div className="showcase-list">
          {fieldShowcase.map((item) => (
            <article key={item.slug} className="showcase-row">
              <Link href={`/projects/${item.slug}`} className="showcase-thumb">
                <img src={item.image} alt={item.imageAlt} />
              </Link>
              <div className="showcase-body">
                <div className="work-entry-head">
                  <h3 className="work-title">
                    <Link href={`/projects/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <span className="work-period">{item.period}</span>
                </div>
                <p className="work-meta">
                  <span>{item.meta}</span>
                  <span className="work-meta-links">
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
                  </span>
                </p>
                <p className="work-summary">
                  {item.summary}
                  <InlineCite nums={item.citations} />
                </p>
              </div>
            </article>
          ))}

          {enablingTooling.map((item) => (
            <article key={item.slug} className="work-entry">
              <div className="work-entry-head">
                <h3 className="work-title">
                  <Link href={`/projects/${item.slug}`}>{item.title}</Link>
                </h3>
                <span className="work-period">{item.period}</span>
              </div>
              <p className="work-meta">
                <span className="work-area">Enabling Tooling · {item.area}</span>
                <span className="work-meta-links">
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
                </span>
              </p>
              <p className="work-summary">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="publications" className="paper-section">
        <h2>Publications</h2>
        <ol className="pub-list">
          {publications.map((pub) => {
            const primaryPaper = pub.links.find((l) => l.external)
            return (
              <li key={pub.title} id={`pub-${pub.num}`} className="pub-item">
                <span className="pub-num">[{pub.num}]</span>
                <div className="pub-content">
                  <div className="pub-title">
                    {primaryPaper ? (
                      <a
                        href={primaryPaper.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {pub.title}
                      </a>
                    ) : (
                      pub.title
                    )}
                  </div>
                  <div className="pub-authors">
                    {pub.authorsBefore}
                    <span className="pub-me">{pub.me}</span>
                    {pub.authorsAfter}
                  </div>
                  <div className="pub-footer">
                    <span className="pub-venue">{pub.venue}</span>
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
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section id="background" className="paper-section">
        <h2>Background</h2>
        <p className="paper-section-lead">
          Brief overview of education and roles — full details and technical skills are in my{' '}
          <a
            href="/resume/Aaron_Wu_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume (PDF)
          </a>
          .
        </p>
        <table className="booktabs">
          <tbody>
            {backgroundSummary.map((entry) => (
              <tr key={`${entry.period}-${entry.head}`}>
                <td className="col-period">{entry.period}</td>
                <td>
                  <span className="entry-head">{entry.head}</span>{' '}
                  <span className="entry-org">— {entry.org}</span>
                  <p className="entry-detail">
                    {entry.note}
                    <InlineCite nums={entry.citations} />
                  </p>
                </td>
                <td className="col-links">
                  {entry.link ? <Link href={entry.link}>[notes]</Link> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PaperLayout>
  )
}
