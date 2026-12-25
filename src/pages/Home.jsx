import { Link } from "react-router";

function Home({ posts, loading, error }) {
  if (loading) {
    return <p className="status">Loading posts...</p>;
  }

  if (error) {
    return (
      <div className="status error">
        <p>{error}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="status">
        <p>No posts yet.</p>
        <Link to="/new" className="btn">
          Write the first post
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="page-head">
        <h1>Latest Posts</h1>
        <Link to="/new" className="btn">
          + New Post
        </Link>
      </div>
      <div className="post-grid">
        {posts.map((post) => (
          <Link key={post.id} to={`/posts/${post.id}`} className="post-card">
            <h2>{post.title}</h2>
            <p className="author">By {post.author}</p>
            <p className="excerpt">
              {post.body.length > 100
                ? post.body.slice(0, 100) + "..."
                : post.body}
            </p>
            <span className="read-more">Read more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Home;
