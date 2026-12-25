import { Link, useParams, useNavigate } from "react-router";

function PostDetail({ posts, loading }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) {
    return <p className="status">Loading post...</p>;
  }

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="status">
        <h1>Post not found</h1>
        <p>There is no post with id "{id}".</p>
        <Link to="/" className="btn">
          Back home
        </Link>
      </div>
    );
  }

  return (
    <article className="post-detail">
      <button className="btn btn-outline" onClick={() => navigate("/")}>
        ← Back to posts
      </button>
      <h1>{post.title}</h1>
      <p className="author">By {post.author}</p>
      <p className="body">{post.body}</p>
    </article>
  );
}

export default PostDetail;
