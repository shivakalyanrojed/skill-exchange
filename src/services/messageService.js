import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp,
  updateDoc,
  doc,
  or
} from 'firebase/firestore';
import { db } from './firebase';

export const messageService = {
  // Send a message
  sendMessage: async (senderId, receiverId, content) => {
    try {
      await addDoc(collection(db, 'messages'), {
        senderId,
        receiverId,
        content,
        read: false,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Send message error:', error);
      throw error;
    }
  },
  
  // Subscribe to messages between two users (real-time)
  subscribeToConversation: (userId, partnerId, callback) => {
    const q = query(
      collection(db, 'messages'),
      or(
        where('senderId', '==', userId),
        where('receiverId', '==', userId)
      ),
      orderBy('createdAt', 'asc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        .filter(msg => 
          (msg.senderId === userId && msg.receiverId === partnerId) ||
          (msg.senderId === partnerId && msg.receiverId === userId)
        );
      callback(messages);
    });
  },
  
  // Mark message as read
  markAsRead: async (messageId) => {
    try {
      await updateDoc(doc(db, 'messages', messageId), {
        read: true
      });
    } catch (error) {
      console.error('Mark read error:', error);
      throw error;
    }
  },
  
  // Get unread message count
  getUnreadCount: async (userId, callback) => {
    const q = query(
      collection(db, 'messages'),
      where('receiverId', '==', userId),
      where('read', '==', false)
    );
    
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.size);
    });
  }
};