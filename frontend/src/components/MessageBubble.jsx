function MessageBubble({ message, isMine }) {
  const date = new Date(message.timestamp);
  const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`message-row ${isMine ? 'mine' : ''}`}>
      <div className="message-bubble">
        <div>{message.message}</div>
        <div className="message-info">{timeString}</div>
      </div>
    </div>
  );
}

export default MessageBubble;
