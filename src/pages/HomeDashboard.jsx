import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, LogIn, BookOpen, Pencil, Check, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { createRoom, joinRoom } from '../services/room.service';
import { updateDisplayName } from '../services/auth.service';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import toast from 'react-hot-toast';

function HomeDashboard() {
  const { user }         = useAuth();
  const navigate         = useNavigate();
  const [code, setCode]  = useState('');
  const [creating, setCreating] = useState(false);
  const [joining, setJoining]   = useState(false);

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput]     = useState('');
  const [savingName, setSavingName]   = useState(false);

  function startEdit() {
    setNameInput(user?.displayName || '');
    setEditingName(true);
  }

  function cancelEdit() {
    setEditingName(false);
    setNameInput('');
  }

  async function saveName() {
    const trimmed = nameInput.trim();
    if (!trimmed) { toast.error('Ad boş ola bilməz'); return; }
    if (trimmed === user?.displayName) { cancelEdit(); return; }
    setSavingName(true);
    try {
      await updateDisplayName(trimmed);
      toast.success('Ad yeniləndi!');
      setEditingName(false);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSavingName(false);
    }
  }

  async function handleCreate() {
    setCreating(true);
    try {
      const roomId = await createRoom(user);
      toast.success('Otaq yaradıldı!');
      navigate(`/room/${roomId}`);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleJoin() {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed || trimmed.length !== 6) {
      toast.error('6 simvollı kod daxil et');
      return;
    }
    setJoining(true);
    try {
      await joinRoom(trimmed, user);
      navigate(`/room/${trimmed}`);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setJoining(false);
    }
  }

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mb-8">
        <Avatar src={user?.photoURL} name={user?.displayName} size="lg" />
        <div className="flex-1 min-w-0">
          {editingName ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') saveName(); if (e.key === 'Escape') cancelEdit(); }}
                className="flex-1 bg-noir-700 border border-crimson-500 rounded-lg px-3 py-1 text-white text-sm focus:outline-none min-w-0"
                maxLength={30}
              />
              <button
                onClick={saveName}
                disabled={savingName}
                className="p-1.5 rounded-lg bg-green-900/50 text-green-400 hover:bg-green-900 transition-colors disabled:opacity-50"
              >
                <Check size={14} />
              </button>
              <button
                onClick={cancelEdit}
                className="p-1.5 rounded-lg bg-noir-600 text-gray-400 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="text-white font-semibold truncate">{user?.displayName}</p>
              <button
                onClick={startEdit}
                className="p-1 rounded-md text-gray-600 hover:text-gray-300 transition-colors flex-shrink-0"
              >
                <Pencil size={13} />
              </button>
            </div>
          )}
          <p className="text-gray-500 text-xs truncate">{user?.email}</p>
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-noir p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-crimson-500/20 flex items-center justify-center">
              <Plus size={20} className="text-crimson-400" />
            </div>
            <div>
              <h2 className="font-semibold text-white">Otaq Yarat</h2>
              <p className="text-gray-500 text-xs">Dostlarına link paylaş</p>
            </div>
          </div>
          <Button onClick={handleCreate} loading={creating} className="w-full">
            Yeni Oyun Başlat
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-noir p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <LogIn size={20} className="text-blue-400" />
            </div>
            <div>
              <h2 className="font-semibold text-white">Otağa Qoşul</h2>
              <p className="text-gray-500 text-xs">6 simvollı kodu daxil et</p>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase().slice(0, 6))}
              placeholder="MFXXXX"
              className="flex-1 bg-noir-700 border border-noir-600 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-center font-mono text-lg tracking-widest focus:outline-none focus:border-crimson-500 transition-colors"
              onKeyDown={e => e.key === 'Enter' && handleJoin()}
            />
            <Button onClick={handleJoin} loading={joining} variant="ghost">
              Qoşul
            </Button>
          </div>
        </motion.div>

        <Link
          to="/rules"
          className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-300 text-sm py-3 transition-colors"
        >
          <BookOpen size={14} />
          Oyun Qaydaları
        </Link>
      </div>
    </PageWrapper>
  );
}

export default HomeDashboard;
