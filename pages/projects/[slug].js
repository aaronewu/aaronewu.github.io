import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'
import PaperLayout from '../../components/PaperLayout'
import ContainerGraph from '../../components/ContainerGraph'
import NanoSamDiagram from '../../components/NanoSamDiagram'
import AgenticPipelineDiagram from '../../components/AgenticPipelineDiagram'

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects')

const mdxComponents = {
  ContainerGraph,
  NanoSamDiagram,
  AgenticPipelineDiagram
}

export default function ProjectNotePage({ frontmatter, mdxSource }) {
  return (
    <PaperLayout
      title={frontmatter.title}
      description={frontmatter.abstract || frontmatter.title}
    >
      <article>
        <header className="note-header">
          <h1 className="note-title">{frontmatter.title}</h1>
          <p className="note-meta">
            {[frontmatter.organization, frontmatter.role, frontmatter.period]
              .filter(Boolean)
              .join(' · ')}
          </p>
          {frontmatter.paperUrls?.length || frontmatter.dockerUrl ? (
            <div className="inline-links">
              {frontmatter.dockerUrl ? (
                <a
                  href={frontmatter.dockerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  [docker hub]
                </a>
              ) : null}
              {frontmatter.paperUrls?.map((url, idx) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  [{frontmatter.paperUrls.length > 1 ? `ieee ${idx + 1}` : 'ieee'}]
                </a>
              ))}
            </div>
          ) : null}
        </header>

        {frontmatter.abstract ? (
          <div className="note-abstract">
            <span className="note-abstract-label">Abstract —</span>
            {frontmatter.abstract}
          </div>
        ) : null}

        <div className="note-body">
          <MDXRemote {...mdxSource} components={mdxComponents} />
        </div>
      </article>
    </PaperLayout>
  )
}

export async function getStaticPaths() {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.mdx'))

  return {
    paths: files.map((file) => ({
      params: { slug: file.replace(/\.mdx$/, '') }
    })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const filePath = path.join(PROJECTS_DIR, `${params.slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const mdxSource = await serialize(content)

  return {
    props: {
      frontmatter: data,
      mdxSource
    }
  }
}
