import Link from 'next/link'
import PaperLayout from '../../components/PaperLayout'
import { projectGroups } from '../../components/portfolio-data'

export default function ProjectsIndexPage() {
  return (
    <PaperLayout
      title="Projects"
      isProjectsIndex
      description="Complete index of robotics research, field platforms, and engineering systems by Aaron E. Wu."
    >
      <header className="note-header">
        <h1 className="note-title">Projects &amp; Technical Notes</h1>
        <p className="note-meta">
          Research testbeds, perception and estimation systems, RF hardware, and marine
          robotics platforms.
        </p>
      </header>

      {projectGroups.map((group) => (
        <section key={group.heading} className="paper-section">
          <h2>{group.heading}</h2>
          <table className="booktabs">
            <thead>
              <tr>
                <th>Period</th>
                <th>Project</th>
                <th style={{ textAlign: 'right', paddingRight: 0 }}>Links</th>
              </tr>
            </thead>
            <tbody>
              {group.items.map((item) => (
                <tr key={item.slug}>
                  <td className="col-period">{item.period}</td>
                  <td>
                    <Link href={`/projects/${item.slug}`} className="entry-head">
                      {item.title}
                    </Link>
                    <p className="entry-detail">{item.summary}</p>
                  </td>
                  <td className="col-links">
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </PaperLayout>
  )
}
