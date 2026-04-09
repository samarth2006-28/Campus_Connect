import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { getPosts, createPost, likePost, addComment, deletePost } from '../services/api';
import './Feed.css';

const Feed = ({ currentUser }) => {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading posts:', error);
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!content.trim()) return;
    
    try {
      const newPost = await createPost({
        author: currentUser._id,
        content
      });
      setPosts([newPost, ...posts]);
      setContent('');
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleLike = async (postId) => {
    try {
      const updatedPost = await likePost(postId, { userId: currentUser._id });
      setPosts(posts.map(p => p._id === postId ? updatedPost : p));
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (postId, comment) => {
    try {
      const updatedPost = await addComment(postId, comment);
      setPosts(posts.map(p => p._id === postId ? updatedPost : p));
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleDelete = async (postId) => {
    try {
      await deletePost(postId);
      setPosts(posts.filter(p => p._id !== postId));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="feed">
        <div className="create-post">
          <h2>Create Post</h2>
          <textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={handleCreatePost} className="btn btn-primary">Post</button>
        </div>
        <div className="posts">
          {posts.length === 0 ? (
            <div className="empty-state">No posts yet. Be the first to post!</div>
          ) : (
            posts.map(post => (
              <PostCard
                key={post._id}
                post={post}
                currentUser={currentUser}
                onLike={handleLike}
                onComment={handleComment}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;

