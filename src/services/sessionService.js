import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs,
  updateDoc,
  doc,
  serverTimestamp,
  or
} from 'firebase/firestore';
import { db } from './firebase';

export const sessionService = {
  // Create a new session
  createSession: async (teacherId, learnerId, skill, scheduledDate = null) => {
    try {
      const sessionRef = await addDoc(collection(db, 'sessions'), {
        teacherId,
        learnerId,
        skill,
        status: 'pending',
        scheduledDate: scheduledDate || null,
        createdAt: serverTimestamp()
      });
      return sessionRef.id;
    } catch (error) {
      console.error('Create session error:', error);
      throw error;
    }
  },
  
  // Get user's sessions (as teacher or learner)
  getUserSessions: async (userId) => {
    try {
      const q = query(
        collection(db, 'sessions'),
        or(
          where('teacherId', '==', userId),
          where('learnerId', '==', userId)
        )
      );
      
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Fetch sessions error:', error);
      return [];
    }
  },
  
  // Update session status
  updateSessionStatus: async (sessionId, status) => {
    try {
      await updateDoc(doc(db, 'sessions', sessionId), {
        status,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Update session error:', error);
      throw error;
    }
  },
  
  // Schedule a session
  scheduleSession: async (sessionId, date) => {
    try {
      await updateDoc(doc(db, 'sessions', sessionId), {
        scheduledDate: date,
        status: 'confirmed',
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Schedule session error:', error);
      throw error;
    }
  }
};