import "../styles/GuestbookList.css";

function GuestbookList({ messages, onDelete }) {
  if (messages.length === 0) {
    return (
      <div className="guestbook-empty">
        <p>Belum ada pesan. Jadilah yang pertama!</p>
      </div>
    );
  }

  return (
    <div className="guestbook-list">
      <h2>Daftar Pesan</h2>
      {messages.map((msg) => (
        <div key={msg.id} className="guestbook-item">
          <div className="guestbook-header">
            <strong className="guestbook-name">{msg.name}</strong>
            <span className="guestbook-date">{msg.date}</span>
          </div>
          <p className="guestbook-email">{msg.email}</p>
          <p className="guestbook-message">{msg.message}</p>
          <button className="guestbook-delete" onClick={() => onDelete(msg.id)}>Hapus</button>
        </div>
      ))}
    </div>
  );
}

export default GuestbookList;
