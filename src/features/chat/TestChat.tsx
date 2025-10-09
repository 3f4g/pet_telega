import type { User } from 'firebase/auth';

import { useChat } from './hooks/useChat';

interface Props {
  currentUser: User;
}

export const MessengerLayout = ({ currentUser }: Props) => {
  const {
    messages,
    conversationsForUI,
    activeConversation,
    text,
    handleSend,
    handleStartChat,
    setActiveConversation,
    setText,
  } = useChat();
  console.log(conversationsForUI);

  // Helper to render fallback avatar initials
  const getInitials = (name?: string | null, uid?: string) => {
    // NOTE: safe initials based on displayName (or uid fallback)
    const src = (name && name.trim()) || uid || '';
    const parts = src.split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return src.slice(0, 2).toUpperCase();
  };

  // Avatar component with image fallback to initials
  const Avatar: React.FC<{ photoURL?: string | null; initials: string }> = ({
    photoURL,
    initials,
  }) => {
    // NOTE: sized 40x40 with rounded full and subtle shadow
    return (
      <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-700 text-white flex items-center justify-center shadow">
        {photoURL ? (
          <img src={photoURL} className="h-full w-full object-cover" />
        ) : (
          <span className="text-sm font-semibold">{initials}</span>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-[90vh] w-full border rounded overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <div className="w-1/3 border-r bg-card p-2 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-2 px-2">Чаты</h2>
        {conversationsForUI &&
          conversationsForUI.map((c) => {
            const isActive = c.id === activeConversation;
            const lastMsg = c.lastMessage?.text ?? '…';
            const initials = getInitials(c.displayName, c.peerId);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveConversation(c.id)}
                className={[
                  'w-full flex items-center gap-3 px-3 py-2 rounded-md mb-1 transition',
                  isActive ? 'bg-primary/10' : 'hover:bg-muted',
                  'text-left',
                ].join(' ')}
              >
                <Avatar photoURL={c.photoURL ?? undefined} initials={initials} />
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{c.displayName}</div>
                  <div className="text-sm text-muted-foreground truncate">{lastMsg}</div>
                </div>
              </button>
            );
          })}

        {/* Новый чат */}
        <div className="mt-4">
          <input
            type="text"
            placeholder="Начать чат с userId"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleStartChat((e.target as HTMLInputElement).value.trim());
                (e.target as HTMLInputElement).value = '';
              }
            }}
            className="w-full px-2 py-1 border rounded text-sm"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex-1 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-2 ${msg.userId === currentUser.uid ? 'text-right' : 'text-left'}`}
            >
              <span
                className={[
                  'inline-block px-3 py-1 rounded shadow-sm max-w-[70%] break-words',
                  msg.userId === currentUser.uid
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground',
                ].join(' ')}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        {activeConversation && (
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              placeholder="Введите сообщение"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-grow px-2 py-1 border rounded text-white"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSend();
                  (e.target as HTMLInputElement).value = '';
                }
              }}
            />
            <button onClick={handleSend} className="px-4 py-1 bg-green-600 text-white rounded">
              Отправить
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
