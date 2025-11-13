import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentForm from "../components/CommentForm";

export default function IndividualPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((postData) => {
        setPost(postData);
        return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
      })
      .then((res) => res.json())
      .then((userData) => {
        setUser(userData);
        return fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
      })
      .then((res) => res.json())
      .then((commentData) => {
        setComments(commentData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading post...</p>;
  if (!post || !user) return <p>Post not found.</p>;

  return (
    <div className="individual-post-container">
      <h1 className="individual-post-title">{post.title}</h1>
      <div className="individual-post-meta">
        ✍️ {user.name} • {user.email}
      </div>
      <p className="individual-post-body">{post.body}</p>

      <CommentForm
        postId={id}
        onCommentAdded={(newComment) => setComments((prev) => [newComment, ...prev])}
      />

      <div className="comment-section">
        <h3>Comments</h3>
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          <ul>
            {comments.map((comment) => (
              <li key={comment.id}>
                <strong>{comment.name}</strong> <br />
                <span>{comment.email}</span>
                <p>{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

 