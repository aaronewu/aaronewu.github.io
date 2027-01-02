import Head from 'next/head'
import Link from 'next/link'

export default function PaperLayout({
  title,
  description,
  isHome = false,
  isProjectsIndex = false,
  children
}) {
  const pageTitle = title ? `${title} — Aaron E. Wu` : 'Aaron E. Wu'

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        {description ? <meta name="description" content={description} /> : null}
      </Head>

      <div className="paper-page">
        {!isHome ? (
          <nav className="paper-breadcrumb" aria-label="Site navigation">
            <Link href="/">← Aaron E. Wu</Link>
            {!isProjectsIndex ? (
              <>
                <span className="paper-sep">·</span>
                <Link href="/projects">All Projects</Link>
              </>
            ) : null}
          </nav>
        ) : null}

        <main>{children}</main>

        <footer className="paper-footer">
          <span>© {new Date().getFullYear()} Aaron E. Wu</span>
          <span>Georgia Institute of Technology · Atlanta, GA</span>
        </footer>
      </div>
    </>
  )
}
