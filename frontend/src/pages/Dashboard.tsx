import { useEffect, useState } from 'react';
import api from '../api/api';
import { Ticket as TicketIcon, Calendar, DollarSign, Loader2, Plus, Info, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Ticket {
  id: string;
  _id: string;
  title: string;
  price: number;
  userId: string;
  version: number;
  isBooked: boolean;
  status?: string;
}

const Dashboard = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchTickets = async () => {
    try {
      const response = await api.get('/tickets');
      // Normalize _id to id if necessary
      const data = (response.data || []).map((t: any) => ({
        ...t,
        id: t.id || t._id
      }));
      setTickets(data);
    } catch (err) {
      setError('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleBook = async (ticket: Ticket) => {
    try {
      await api.patch(`/tickets/${ticket.id}/book`, { version: ticket.version });
      fetchTickets();
    } catch (err) {
      alert('Failed to book ticket');
    }
  };

  const handleCancel = async (ticket: Ticket) => {
    try {
      await api.patch(`/tickets/${ticket.id}/cancel`, { version: ticket.version });
      fetchTickets();
    } catch (err) {
      alert('Failed to cancel booking');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) return;
    try {
      await api.delete(`/tickets/${id}`);
      fetchTickets();
    } catch (err) {
      alert('Failed to delete ticket');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-500" />
        <p className="text-slate-400 font-medium">Loading amazing events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white">Tickets</h1>
          <p className="text-slate-400 mt-2">Discover and book tickets for your favorite events.</p>
        </div>
        <Link
          to="/tickets/create"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Sell Ticket
        </Link>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
          <Info className="w-5 h-5" />
          <p>{error}</p>
        </div>
      )}

      {tickets.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
          <TicketIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-300">No tickets available</h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-2">
            Be the first one to create a ticket and share your event with the world!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-slate-900 rounded-3xl border border-slate-800 p-6 hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/5 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4">
                {ticket.isBooked ? (
                  <span className="bg-emerald-500/10 text-emerald-400 text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Booked
                  </span>
                ) : (
                  <span className="bg-indigo-500/10 text-indigo-400 text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-indigo-500/20 flex items-center gap-1">
                    Available
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-indigo-500/10 rounded-2xl group-hover:bg-indigo-500/20 transition-colors">
                  <TicketIcon className="w-8 h-8 text-indigo-400" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{ticket.title}</h3>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span className="text-lg font-bold text-slate-200">
                    ${ticket.price.toFixed(2)}
                  </span>
                </div>
                {/* Mock date for UI aesthetics */}
                <div className="flex items-center gap-2 text-slate-500 text-xs">
                  <Calendar className="w-4 h-4" />
                  June 24, 2024 • 8:00 PM
                </div>
              </div>

              <div className="flex items-center gap-3">
                {ticket.isBooked ? (
                  user?.id === ticket.userId ? (
                    <button
                      onClick={() => handleCancel(ticket)}
                      className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel
                    </button>
                  ) : (
                    <button className="flex-1 bg-slate-800 text-slate-500 font-bold py-3 rounded-xl cursor-not-allowed" disabled>
                      Sold Out
                    </button>
                  )
                ) : (
                  <button
                    onClick={() => handleBook(ticket)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all transform active:scale-95"
                  >
                    Get Ticket
                  </button>
                )}

                {user?.id === ticket.userId && (
                  <button
                    onClick={() => handleDelete(ticket.id)}
                    className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    title="Delete Ticket"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
