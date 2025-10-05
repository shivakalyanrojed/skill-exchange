import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { messageService } from '../../services/messageService';

export const Messages = () => {
  const { user, mockUsers } = useAuth();
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const messagesEndRef = useRef(null);

  // Get list of users you've messaged
  useEffect(() => {
    if (!user) return;
    
    // For now, show all other users as potential conversations
    const partners = mockUsers.filter(u => u.uid !== user.uid);
    setConversations(partners);
  }, [user, mockUsers]);

  // Subscribe to messages with selected partner
  useEffect(() => {
    if (!user || !selectedPartner) return;

    const unsubscribe = messageService.subscribeToConversation(
      user.uid,
      selectedPartner.uid,
      (msgs) => {
        setMessages(msgs);
        scrollToBottom();
      }
    );

    return () => unsubscribe();
  }, [user, selectedPartner]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedPartner) return;

    try {
      await messageService.sendMessage(
        user.uid,
        selectedPartner.uid,
        newMessage.trim()
      );
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (!selectedPartner) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Messages</h1>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Select a conversation</h2>
          <div className="space-y-3">
            {conversations.length > 0 ? (
              conversations.map(partner => (
                <button
                  key={partner.uid}
                  onClick={() => setSelectedPartner(partner)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition border border-gray-200"
                >
                  <img
                    src={`https://placehold.co/50x50/7c3aed/ffffff?text=${partner.name[0]}`}
                    alt={partner.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800">{partner.name}</h3>
                    <p className="text-sm text-gray-500">{partner.skills[0]}</p>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-12 text-gray-500">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No conversations yet. Find a partner to start messaging!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen pb-16">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center gap-4">
        <button
          onClick={() => setSelectedPartner(null)}
          className="text-indigo-600 font-semibold"
        >
          ← Back
        </button>
        <img
          src={`https://placehold.co/40x40/7c3aed/ffffff?text=${selectedPartner.name[0]}`}
          alt={selectedPartner.name}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h2 className="font-bold text-gray-800">{selectedPartner.name}</h2>
          <p className="text-xs text-gray-500">{selectedPartner.skills[0]}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.length > 0 ? (
          messages.map((msg, idx) => {
            const isOwn = msg.senderId === user.uid;
            return (
              <div
                key={idx}
                className={`mb-4 flex ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    isOwn
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-800 border'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${isOwn ? 'text-indigo-200' : 'text-gray-400'}`}>
                    {msg.createdAt?.toDate?.()?.toLocaleTimeString() || 'Just now'}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-gray-400">
            <p>No messages yet. Start the conversation!</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
};