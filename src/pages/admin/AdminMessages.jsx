import { usePageTitle } from '../../hooks/usePageTitle';
import { useAppContext } from '../../context/AppContext';

function formatTimestamp(iso) {
  return new Date(iso).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminMessages() {
  usePageTitle('Messages');
  const { messages, deleteMessage } = useAppContext();

  const sorted = [...messages].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const handleDelete = (id) => {
    if (window.confirm('Delete this message?')) {
      deleteMessage(id);
    }
  };

  return (
    <div>
      <header className="admin-page-header">
        <h1>Messages</h1>
        <p>Contact form submissions from the public site.</p>
      </header>

      {sorted.length === 0 ? (
        <p className="empty-state">No messages yet.</p>
      ) : (
        <div className="messages-list">
          {sorted.map((msg) => (
            <article key={msg.id} className="message-card">
              <header className="message-card__header">
                <div>
                  <strong>{msg.name}</strong>
                  <span className="message-card__email">{msg.email}</span>
                </div>
                <time dateTime={msg.date}>{formatTimestamp(msg.date)}</time>
              </header>
              <p className="message-card__phone">Phone: {msg.phone}</p>
              <p className="message-card__body">{msg.message}</p>
              <button
                type="button"
                className="btn-sm btn-delete"
                onClick={() => handleDelete(msg.id)}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
