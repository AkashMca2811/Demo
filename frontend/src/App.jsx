import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import Login from './components/Login';
import Register from './components/Register';
import Chat from './components/Chat';
import { getToken, getUserFromStorage } from './utils/auth';

const SERVER_URL = 'http://localhost:5000';
const socket = io(SERVER_URL, { autoConnect: false });

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(getUserFromStorage());

  useEffect(() => {
    if (user) {
      socket.auth = { userId: user.id };
      socket.connect();

      socket.emit('userConnected', user.id);

      return () => {
        socket.disconnect();
      };
    }
  }, [user]);

  const handleLoginSuccess = userData => {
    setUser(userData);
    setPage('chat');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setPage('login');
  };

  const authProps = {
    serverUrl: SERVER_URL,
    onAuthSuccess: handleLoginSuccess,
    socket,
    user,
    onLogout: handleLogout
  };

  return (
    <div className="app-shell">
      <div className="app-header">
        <h1>MERN Chat</h1>
      </div>
      {!user && page === 'login' && (
        <Login {...authProps} onSwitch={() => setPage('register')} />
      )}
      {!user && page === 'register' && (
        <Register {...authProps} onSwitch={() => setPage('login')} />
      )}
      {user && <Chat {...authProps} />}
    </div>
  );
}

export default App;
