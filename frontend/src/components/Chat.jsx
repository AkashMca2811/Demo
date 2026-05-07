import { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { authHeaders, getToken } from '../utils/auth';
import Sidebar from './Sidebar';
import MessageBubble from './MessageBubble';

function Chat({ serverUrl, user, onLogout, socket }) {
  const [users, setUsers] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [error, setError] = useState('');
  const messageListRef = useRef(null);

  const activeUser = useMemo(() => users.find(u => u._id === activeUserId), [users, activeUserId]);

  useEffect(() => {
    if (!user) return;

    const loadUsers = async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/users`, authHeaders());
        setUsers(response.data);
      } catch (err) {
        setError('Unable to load users.');
      }
    };

    loadUsers();
  }, [user, serverUrl]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = message => {
      if (message.senderId === activeUserId || message.receiverId === activeUserId) {
        setMessages(prev => [...prev, message]);
      }
    };

    const handleOnlineUsers = list => {
      setOnlineUsers(list);
    };

    socket.on('receiveMessage', handleReceiveMessage);
    socket.on('onlineUsers', handleOnlineUsers);

    return () => {
      socket.off('receiveMessage', handleReceiveMessage);
      socket.off('onlineUsers', handleOnlineUsers);
    };
  }, [socket, activeUserId]);

  useEffect(() => {
    if (!activeUserId) return;

    const loadMessages = async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/messages/${activeUserId}`, authHeaders());
        setMessages(response.data);
      } catch (err) {
        setError('Unable to fetch messages.');
      }
    };

    loadMessages();
  }, [activeUserId, serverUrl]);

  useEffect(() => {
    const scrollEl = messageListRef.current;
    if (scrollEl) {
      scrollEl.scrollTop = scrollEl.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !activeUserId) return;

    const payload = {
      receiverId: activeUserId,
      message: newMessage.trim()
    };

    try {
      const response = await axios.post(`${serverUrl}/api/messages`, payload, authHeaders());
      const sentMessage = response.data;
      setMessages(prev => [...prev, sentMessage]);
      socket.emit('sendMessage', sentMessage);
      setNewMessage('');
    } catch (err) {
      setError('Unable to send message.');
    }
  };

  return (
    <div className="chat-page">
      <div className="sidebar">
        <div className="sidebar-card">
          <div className="chat-header">
            <div>
              <h2>Users</h2>
              <p>Select someone to chat with.</p>
            </div>
            <button className="logout" onClick={onLogout}>Logout</button>
          </div>
          <Sidebar
            users={users}
            activeUserId={activeUserId}
            onSelect={setActiveUserId}
            onlineUsers={onlineUsers}
          />
        </div>
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <div>
            <h2>{activeUser ? activeUser.name : 'Select a user'}</h2>
            <p>{activeUser ? activeUser.email : 'Chat with a user in real time'}</p>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="messages" ref={messageListRef}>
          {messages.map(msg => (
            <MessageBubble key={msg._id || msg.timestamp} message={msg} isMine={msg.senderId === user.id} />
          ))}
          {!messages.length && activeUser && (
            <p style={{ color: '#627d98', marginTop: 14 }}>Start the conversation.</p>
          )}
        </div>

        <div className="compose-row">
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder={activeUser ? 'Type a message...' : 'Select a user to start chatting'}
            disabled={!activeUser}
          />
          <button className="primary" onClick={handleSend} disabled={!activeUser || !newMessage.trim()}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
