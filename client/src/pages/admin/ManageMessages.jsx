import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function ManageMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'
  const [selected, setSelected] = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/messages')
      .then((res) => setMessages(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    await api.patch(`/messages/${id}/read`);
    load();
  };

  const remove = async (id) => {
    if (!confirm('Delete this message permanently?')) return;
    await api.delete(`/messages/${id}`);
    if (selected?._id === id) setSelected(null);
    load();
  };

  const displayed = filter === 'unread'
    ? messages.filter((m) => !m.read)
    : messages;

  const unreadCount = messages.filter((m) => !m.read).length;

  const handleOpen = async (msg) => {
    setSelected(msg);
    if (!msg.read) await markRead(msg._id);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Inbox</p>
          <h1 className="font-serif text-4xl text-charcoal">Messages</h1>
          <p className="text-gray-500 mt-2 text-sm">
            {messages.length} total · {unreadCount} unread
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors ${
              filter === 'all'
                ? 'bg-charcoal text-white'
                : 'border border-charcoal text-charcoal hover:border-gold hover:text-gold'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors ${
              filter === 'unread'
                ? 'bg-gold text-white'
                : 'border border-gold text-gold hover:bg-gold hover:text-white'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm divide-y divide-gray-100 max-h-[70vh] overflow-y-auto">
          {loading ? (
            <p className="p-6 text-gray-400 text-sm">Loading...</p>
          ) : displayed.length === 0 ? (
            <p className="p-6 text-gray-400 text-sm">
              {filter === 'unread' ? 'No unread messages.' : 'No messages yet.'}
            </p>
          ) : (
            displayed.map((msg) => (
              <button
                key={msg._id}
                onClick={() => handleOpen(msg)}
                className={`w-full text-left p-5 hover:bg-cream transition-colors ${
                  selected?._id === msg._id ? 'bg-cream border-l-4 border-gold' : ''
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-1">
                  <p className={`text-sm ${msg.read ? 'font-medium text-charcoal' : 'font-bold text-charcoal'}`}>
                    {msg.name}
                    {!msg.read && (
                      <span className="ml-2 inline-block w-2 h-2 rounded-full bg-gold align-middle" />
                    )}
                  </p>
                  <p className="text-xs text-gray-400 whitespace-nowrap">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-xs text-gray-500 truncate mb-1">{msg.email}</p>
                {msg.subject && (
                  <p className="text-xs font-medium text-charcoal truncate">{msg.subject}</p>
                )}
                <p className="text-xs text-gray-500 truncate">{msg.message}</p>
              </button>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-8 min-h-[300px]">
          {!selected ? (
            <div className="flex items-center justify-center h-full text-gray-400">
              <p className="text-sm tracking-widest uppercase">Select a message to read</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-start mb-6 pb-6 border-b border-gray-200">
                <div>
                  <h2 className="font-serif text-2xl text-charcoal mb-2">
                    {selected.subject || '(No subject)'}
                  </h2>
                  <p className="text-sm text-gray-600">
                    From: <span className="font-medium">{selected.name}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Email:{' '}
                    <a href={`mailto:${selected.email}`} className="text-gold hover:underline">
                      {selected.email}
                    </a>
                  </p>
                  {selected.phone && (
                    <p className="text-sm text-gray-600">
                      Phone:{' '}
                      <a href={`tel:${selected.phone}`} className="text-gold hover:underline">
                        {selected.phone}
                      </a>
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => remove(selected._id)}
                  className="text-red-500 hover:text-red-700 text-xs tracking-widest uppercase"
                >
                  Delete
                </button>
              </div>

              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {selected.message}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your enquiry'}`}
                  className="bg-gold hover:bg-gold-dark text-white px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
                >
                  Reply via Email
                </a>
                {selected.phone && (
                  <a
                    href={`tel:${selected.phone}`}
                    className="border border-charcoal hover:border-gold hover:text-gold text-charcoal px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
                  >
                    Call
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}