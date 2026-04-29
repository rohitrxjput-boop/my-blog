import PostCard from '../components/PostCard'
import { posts } from '../data/posts'
import heroImg from '../assets/hero.png'

const Home = () => {
  const recentPosts = posts.slice(0, 3)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-bg">
          <img src={heroImg} alt="Blog hero" className="hero-image" />
        </div>
        <div className="hero-content">
          <h1>Welcome to My Blog</h1>
          <p>Thoughts on React, JavaScript, web development, and building things on the internet.</p>
          <a href="/blog" className="cta-button">Read Latest Posts</a>
        </div>
      </section>
      <section className="recent-posts">
        <div className="container">
          <h2>Recent Posts</h2>
          <div className="posts-grid">
            {recentPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="view-all">
            <a href="/blog" className="button">View All Posts</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

