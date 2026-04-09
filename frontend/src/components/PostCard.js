import React, { useState } from 'react';
import './PostCard.css';

const PostCard = ({ post, currentUser, onLike, onComment, onDelete }) => {
  const [commentText, setCommentText] = useState('');

  const handleComment = () => {
    if (commentText.trim()) {
      onComment(post._id, {
        user: currentUser._id,
        text: commentText
      });
      setCommentText('');
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          <div className="avatar">{post.author?.name?.[0] || 'U'}</div>
          <div>
            <strong>{post.author?.name || 'Unknown'}</strong>
            <small>{new Date(post.createdAt).toLocaleDateString()}</small>
          </div>
        </div>
        {currentUser?._id === post.author?._id && (
          <button onClick={() => onDelete(post._id)} className="btn-delete">Delete</button>
        )}
      </div>
      <div className="post-content">{post.content}</div>
      {post.image && <img src={post.image} alt="Post" className="post-image" />}
      <div className="post-actions">
        <button 
          onClick={() => onLike(post._id)}
          className={`btn-like ${post.likes?.includes(currentUser?._id) ? 'liked' : ''}`}
        >
          ❤️ {post.likes?.length || 0}
        </button>
        <span>💬 {post.comments?.length || 0}</span>
      </div>
      <div className="post-comments">
        {post.comments?.map((comment, idx) => (
          <div key={idx} className="comment">
            <strong>{comment.user?.name || 'Unknown'}:</strong> {comment.text}
          </div>
        ))}
        <div className="comment-input">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button onClick={handleComment} className="btn-primary">Comment</button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;

