import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';
import { generateUniqueSlug } from '../utils/slugify';

const POSTS_COLLECTION = 'posts';
const POSTS_PER_PAGE = 10;

export const postService = {
  // Get all public posts
  getAllPublicPosts: async () => {
    try {
      const q = query(
        collection(db, POSTS_COLLECTION),
        where('published', '==', true),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const posts = [];
      
      querySnapshot.forEach((doc) => {
        posts.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });
      
      return posts;
    } catch (error) {
      console.error('Error fetching posts:', error);
      // If index is building, return empty array instead of throwing
      if (error.code === 'failed-precondition' || error.message.includes('index')) {
        console.log('Index is building. This may take a few minutes.');
        return [];
      }
      throw new Error(error.message);
    }
  },

  // Get user's posts (published)
  getUserPosts: async (userId) => {
    try {
      const q = query(
        collection(db, POSTS_COLLECTION),
        where('authId', '==', userId),
        where('published', '==', true),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const posts = [];
      
      querySnapshot.forEach((doc) => {
        posts.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });
      
      return posts;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Get user's drafts
  getUserDrafts: async (userId) => {
    try {
      const q = query(
        collection(db, POSTS_COLLECTION),
        where('authId', '==', userId),
        where('published', '==', false),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const drafts = [];
      
      querySnapshot.forEach((doc) => {
        drafts.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });
      
      return drafts;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Get single post by ID
  getPostById: async (postId) => {
    try {
      const docRef = doc(db, POSTS_COLLECTION, postId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
          createdAt: docSnap.data().createdAt?.toDate(),
          updatedAt: docSnap.data().updatedAt?.toDate()
        };
      } else {
        throw new Error('Post not found');
      }
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Create new post
  createPost: async (postData, userId) => {
    try {
      const { title, content, published } = postData;
      const slug = generateUniqueSlug(title);
      
      const docRef = await addDoc(collection(db, POSTS_COLLECTION), {
        title,
        content,
        slug,
        authId: userId,
        published: published === true || published === 'published',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return {
        id: docRef.id,
        title,
        content,
        slug,
        authId: userId,
        published: published === true || published === 'published'
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Update post
  updatePost: async (postId, postData) => {
    try {
      const { title, content, published } = postData;
      const updateData = {
        title,
        content,
        published: published === true || published === 'published',
        updatedAt: serverTimestamp()
      };
      
      // Regenerate slug if title changed
      if (title) {
        updateData.slug = generateUniqueSlug(title);
      }
      
      const docRef = doc(db, POSTS_COLLECTION, postId);
      await updateDoc(docRef, updateData);
      
      return { success: true };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Delete post
  deletePost: async (postId) => {
    try {
      await deleteDoc(doc(db, POSTS_COLLECTION, postId));
      return { success: true };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Get posts with pagination
  getPostsPaginated: async (pageSize = POSTS_PER_PAGE, lastPost = null) => {
    try {
      let q = query(
        collection(db, POSTS_COLLECTION),
        where('published', '==', true),
        orderBy('createdAt', 'desc'),
        limit(pageSize)
      );

      // If lastPost is provided, start after it
      if (lastPost) {
        q = query(
          collection(db, POSTS_COLLECTION),
          where('published', '==', true),
          orderBy('createdAt', 'desc'),
          startAfter(lastPost.createdAt),
          limit(pageSize)
        );
      }

      const querySnapshot = await getDocs(q);
      const posts = [];
      
      querySnapshot.forEach((doc) => {
        posts.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });

      return {
        posts,
        hasMore: posts.length === pageSize,
        lastPost: posts.length > 0 ? posts[posts.length - 1] : null
      };
    } catch (error) {
      console.error('Error fetching paginated posts:', error);
      throw new Error(error.message);
    }
  },

  // Get post by slug
  getPostBySlug: async (slug) => {
    try {
      const q = query(
        collection(db, POSTS_COLLECTION),
        where('slug', '==', slug),
        limit(1)
      );

      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        };
      } else {
        throw new Error('Post not found');
      }
    } catch (error) {
      console.error('Error fetching post by slug:', error);
      throw new Error(error.message);
    }
  }
};
