import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const USERS_COLLECTION = 'users';

export const USER_ROLES = {
  ADMIN: 'admin',
  AUTHOR: 'author',
  PENDING: 'pending'
};

export const userService = {
  // Create user profile after registration
  createUserProfile: async (userId, email, name) => {
    try {
      await setDoc(doc(db, USERS_COLLECTION, userId), {
        email,
        name,
        role: USER_ROLES.PENDING,
        approved: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw new Error(error.message);
    }
  },

  // Get user profile
  getUserProfile: async (userId) => {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
          createdAt: docSnap.data().createdAt?.toDate(),
          updatedAt: docSnap.data().updatedAt?.toDate()
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw new Error(error.message);
    }
  },

  // Get all pending users (for admin)
  getPendingUsers: async () => {
    try {
      const q = query(
        collection(db, USERS_COLLECTION),
        where('role', '==', USER_ROLES.PENDING),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const users = [];
      
      querySnapshot.forEach((doc) => {
        users.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });
      
      return users;
    } catch (error) {
      console.error('Error fetching pending users:', error);
      throw new Error(error.message);
    }
  },

  // Get all users (for admin)
  getAllUsers: async () => {
    try {
      const q = query(
        collection(db, USERS_COLLECTION),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const users = [];
      
      querySnapshot.forEach((doc) => {
        users.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate()
        });
      });
      
      return users;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new Error(error.message);
    }
  },

  // Approve user (admin action)
  approveUser: async (userId) => {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      await updateDoc(docRef, {
        role: USER_ROLES.AUTHOR,
        approved: true,
        approvedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error approving user:', error);
      throw new Error(error.message);
    }
  },

  // Reject user (admin action)
  rejectUser: async (userId) => {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      await updateDoc(docRef, {
        role: USER_ROLES.PENDING,
        approved: false,
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error rejecting user:', error);
      throw new Error(error.message);
    }
  },

  // Make user admin (admin action)
  makeAdmin: async (userId) => {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      await updateDoc(docRef, {
        role: USER_ROLES.ADMIN,
        approved: true,
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error making user admin:', error);
      throw new Error(error.message);
    }
  },

  // Check if user is admin
  isAdmin: async (userId) => {
    try {
      console.log('isAdmin check for userId:', userId);
      const profile = await userService.getUserProfile(userId);
      console.log('User profile:', profile);
      console.log('Is admin?', profile?.role === USER_ROLES.ADMIN);
      return profile?.role === USER_ROLES.ADMIN;
    } catch (error) {
      console.error('Error in isAdmin:', error);
      return false;
    }
  },

  // Check if user is approved author
  isApprovedAuthor: async (userId) => {
    try {
      const profile = await userService.getUserProfile(userId);
      console.log('isApprovedAuthor check for:', userId, profile);
      
      // Admins are automatically considered approved authors
      if (profile?.role === USER_ROLES.ADMIN) {
        console.log('User is admin - auto approved');
        return true;
      }
      
      // Regular authors need approved flag
      const isApproved = profile?.approved === true && profile?.role === USER_ROLES.AUTHOR;
      console.log('Author approval status:', isApproved);
      return isApproved;
    } catch (error) {
      console.error('Error in isApprovedAuthor:', error);
      return false;
    }
  }
};
