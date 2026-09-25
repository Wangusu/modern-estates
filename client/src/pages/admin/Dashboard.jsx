import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    properties: 0,
    services: 0,
    projects: 0,
    messages: 0,
    unread: 0,
  });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/properties'),
      api.get('/services'),
      api.get('/projects'),
      api.get('/messages'),
    ])
      .then(([props, servs, projs, msgs]) => {
        setStats({
          properties: props.data.length,
          services: servs.data.length,
          projects: projs.data.length,
          messages: msgs.data.length,
          unread: msgs.data.filter((m) => !m.read).length,
        });
        setRecentMessages(msgs.data.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Properties', value: stats.properties, to: '/admin/properties', color: 'gold' },
    { label: 'Services', value: stats.services, to: '/admin/services', color: 'charcoal' },
    { label: 'Projects', value: stats.projects, to: '/admin/projects', color: 'gold' },
    { label: 'Messages', value: stats.messages, to: '/admin/messages', color: 'charcoal', badge: stats.unread },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs tracking-widest uppercase text-gold mb-2">Dashboard</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Welcome back{user?.name ? `, ${user.name}` : ''}
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Manage your website content from this panel.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow border-t-4 border-gold relative"
          >
            <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">
              {card.label}
            </p>
            <p className="font-serif text-4xl text-charcoal">
              {loading ? '—' : card.value}
            </p>
            {card.badge > 0 && (
              <span className="absolute top-4 right-4 bg-gold text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {card.badge}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-10">
        <h2 className="font-serif text-xl text-charcoal mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/properties"
            className="bg-gold hover:bg-gold-dark text-white px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            + Add Property
          </Link>
          <Link
            to="/admin/projects"
            className="bg-charcoal hover:bg-charcoal-dark text-white px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            + Add Project
          </Link>
          <Link
            to="/admin/services"
            className="border border-charcoal hover:border-gold hover:text-gold text-charcoal px-5 py-2.5 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            Manage Services
          </Link>
        </div>
      </div>

      {/* Recent messages */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-serif text-xl text-charcoal">Recent Messages</h2>
          <Link to="/admin/messages" className="text-xs text-gold hover:underline tracking-widest uppercase">
            View All →
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-400 text-sm py-8 text-center">Loading...</p>
        ) : recentMessages.length === 0 ? (
          <p className="text-gray-400 text-sm py-8 text-center">No messages yet.</p>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <div
                key={msg._id}
                className={`border-l-4 p-4 rounded ${
                  msg.read ? 'border-gray-200 bg-gray-50' : 'border-gold bg-gold/5'
                }`}
              >
                <div className="flex justify-between items-start gap-4 mb-1">
                  <p className="font-semibold text-charcoal text-sm">
                    {msg.name}
                    {!msg.read && (
                      <span className="ml-2 text-xs bg-gold text-white px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mb-1">{msg.email}</p>
                {msg.subject && <p className="text-sm font-medium text-charcoal mb-1">{msg.subject}</p>}
                <p className="text-sm text-gray-600 line-clamp-2">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}