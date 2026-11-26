import { motion } from 'framer-motion'
import { Link, useParams, Navigate } from 'react-router-dom'
import { blogPosts } from '../data/blogData'

const renderMarkdown = (text) => {
  if (!text) return null;
  const html = text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background: rgba(18, 19, 25, 0.06); padding: 0.15rem 0.4rem; border-radius: 4px; font-family: monospace; font-size: 0.9em;">$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: var(--accent-orange); text-decoration: underline;">$1</a>');
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

export default function BlogDetailPage() {
  const { blogSlug } = useParams()
  const post = blogPosts.find(p => p.slug === blogSlug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <div className="page blog-detail-page">
      <section className="page-hero page-hero-alt" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ maxWidth: '1100px', margin: '0 auto' }}
          >
            <Link to="/blog" className="back-link" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--ink-light)', textDecoration: 'none', fontWeight: 500 }}>
              ← Back to Blog
            </Link>
            <div className="blog-meta-row" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span className="blog-date" style={{ color: 'var(--ink-light)', fontWeight: 500 }}>{post.date}</span>
              <span style={{ color: 'var(--border)' }}>•</span>
              <span className="blog-read-time" style={{ color: 'var(--accent-orange)', fontWeight: 600 }}>{post.readTime}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '2rem', lineHeight: 1.1 }}>{post.title}</h1>
            <div className="chip-row">
              {post.tags.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
            {post.coverImage && !post.video && (
              <div className="blog-cover-container" style={{ marginTop: '2.5rem' }}>
                <img
                  src={post.coverImage}
                  alt={post.title}
                  style={{
                    width: '100%',
                    borderRadius: '1.5rem',
                    border: '1px solid rgba(18, 19, 25, 0.1)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
                    display: 'block'
                  }}
                />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <motion.article
            className="blog-article"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ maxWidth: '1100px', margin: '0 auto' }}
          >
            {post.video && (
              <div className="blog-video-container">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  width={post.video.width}
                  height={post.video.height}
                  poster={post.video.poster}
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '1.25rem',
                    border: '1px solid rgba(18, 19, 25, 0.1)',
                    backgroundColor: '#000',
                    display: 'block'
                  }}
                >
                  <source src={post.video.src} type="video/mp4" />
                </video>
              </div>
            )}

            {(post.sections?.length > 0 || post.references?.length > 0) && (
              <div className="blog-article-body">
                {post.sections.map((section) => (
                  <div key={section.heading} className="blog-section">
                    <h3>{section.heading}</h3>
                    {section.image && (
                      <figure className="blog-section-figure" style={{ margin: '1.75rem 0 2rem' }}>
                        <img
                          src={section.image}
                          alt={section.caption || section.heading}
                          style={{
                            width: '100%',
                            borderRadius: '1rem',
                            border: '1px solid rgba(18, 19, 25, 0.1)',
                            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.05)',
                            display: 'block'
                          }}
                        />
                        {section.caption && (
                          <figcaption style={{
                            marginTop: '0.75rem',
                            fontSize: '0.88rem',
                            color: 'var(--ink-light)',
                            textAlign: 'center',
                            fontStyle: 'italic'
                          }}>
                            {section.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                    {section.body.split('\n\n').map((para, i) => (
                      <p key={i}>{renderMarkdown(para)}</p>
                    ))}
                  </div>
                ))}

                {post.references && post.references.length > 0 && (
                  <div className="blog-section blog-references">
                    <h3>References</h3>
                    <ol>
                      {post.references.map((ref, i) => (
                        <li key={i}>{renderMarkdown(ref)}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            )}
          </motion.article>
        </div>
      </section>
    </div>
  )
}
