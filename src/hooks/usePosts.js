import { useState, useEffect } from 'react';
import { postService } from '../firebase/postService';

export const usePosts = (type = 'public', userId = null) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let data = [];
      
      switch (type) {
        case 'public':
          data = await postService.getAllPublicPosts();
          break;
        case 'user':
          if (userId) {
            data = await postService.getUserPosts(userId);
          }
          break;
        case 'drafts':
          if (userId) {
            data = await postService.getUserDrafts(userId);
          }
          break;
        default:
          data = await postService.getAllPublicPosts();
      }
      
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [type, userId]);

  const refresh = () => {
    fetchPosts();
  };

  return { posts, loading, error, refresh };
};

export default usePosts;