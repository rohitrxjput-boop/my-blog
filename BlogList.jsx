import { posts } from '../data/posts'
import PostCard from '../components/PostCard'
import { Search, Filter } from 'lucide-react'
import { useState } from 'react'

const BlogList = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="blog-list-page">
      <div className="container">
        <div className="page-header">
          <h1>All Posts</h1>
          <p>{filteredPosts.length} posts</p>
        </div>
        <div className="search-section">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="posts-grid">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        {filteredPosts.length === 0 && (
          <div className="no-posts">
            <h3>No posts found</h3>
            <p>Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogList

