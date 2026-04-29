import { useParams, Link } from 'react-router-dom'
import { posts } from '../data/posts'
import ReactMarkdown from 'react-markdown'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { marked } from 'marked'

const PostDetail = () => {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="container">
        <div className="not-found">
          <h1>Post Not Found</h1>
          <Link to="/blog" className="button">← Back to Blog</Link>
        </div>
      </div>
    )
  }

  // Parse markdown content with marked
  const htmlContent = marked(post.content, { breaks: true })

  return (
    <article className="post-detail-page">
      <div className="container">
        <Link to="/blog" className="back-link">
          <ArrowLeft size={20} /> Back to Blog
        </Link>
        <header className="post-header">
          <div className="post-meta">
            <Calendar size={16} />
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
          </div>
          <h1>{post.title}</h1>
        </header>
        <div className="post-content">
          <div 
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
        <div className="post-actions">
          <Link to="/blog" className="button secondary">← All Posts</Link>
        </div>
      </div>
    </article>
  )
}

export default PostDetail

