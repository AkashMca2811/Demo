function Sidebar({ users, activeUserId, onSelect, onlineUsers }) {
  return (
    <ul className="user-list">
      {users.map(user => {
        const isOnline = onlineUsers.includes(user._id);
        const nameLetter = user.name.charAt(0).toUpperCase();
        return (
          <li
            key={user._id}
            className={`user-item ${activeUserId === user._id ? 'selected' : ''}`}
            onClick={() => onSelect(user._id)}
          >
            <div className="user-info">
              <div className="user-avatar">{nameLetter}</div>
              <div>
                <strong>{user.name}</strong>
                <div style={{ fontSize: 12, color: '#627d98' }}>{user.email}</div>
              </div>
            </div>
            <div className={`status-dot ${isOnline ? 'online' : ''}`} title={isOnline ? 'Online' : 'Offline'} />
          </li>
        );
      })}
    </ul>
  );
}

export default Sidebar;
