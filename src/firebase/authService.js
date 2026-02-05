import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { auth } from './firebaseConfig';
import { userService } from './userService';

export const authService = {
  // Register new user
  register: async (name, email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update user profile with name
      await updateProfile(user, {
        displayName: name
      });

      // Create user profile in Firestore
      await userService.createUserProfile(user.uid, email, name);
      
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          displayName: name
        }
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Check if user profile exists, create if not
      try {
        const profile = await userService.getUserProfile(user.uid);
        if (!profile) {
          console.log('User profile not found, creating one...');
          await userService.createUserProfile(
            user.uid, 
            user.email, 
            user.displayName || 'User'
          );
        }
      } catch (profileError) {
        console.error('Error checking/creating profile:', profileError);
      }
      
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName
        }
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Logout user
  logout: async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Get current user
  getCurrentUser: () => {
    return auth.currentUser;
  }
};