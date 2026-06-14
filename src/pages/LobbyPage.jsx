import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Radio, Lock, RefreshCw, Eye, EyeOff, FlaskConical, UserPlus, Trash2, Play } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useRoom } from '../hooks/useRoom';
import { startGame } from '../services/game.service';
import { updateMode, leaveRoom, joinRoom, setRoomPin, addFakePlayers, clearFakePlayers } from '../services/room.service';
import { saveRoomToHistory } from '../utils/roomHistory';
import PageWrapper from '../components/layout/PageWrapper';
import ShareLink from '../components/lobby/ShareLink';
import RoomConfig from '../components/lobby/RoomConfig';
import PlayerSlot from '../components/lobby/PlayerSlot';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Avatar from '../components/ui/Avatar';
import toast from 'react-hot-toast';

// ─── PIN giriş ekranı ────────────────────────────────────────────
function PinEntry({ room, user, onSuccess }) {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [error, setError]   = useState('');
  const [joining, setJoining] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  function handleDigit(i, val) {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    setError('');
    if (val && i < 3) refs[i + 1].current?.focus();
  }

  function handleKeyDown(i, e) {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      refs[i - 1].current?.focus();
    }
  }

  async function handleSubmit() {
    const entered = digits.join('');
    if (entered.length < 4) { setError('4 rəqəm daxil et'); return; }
    if (entered !== room.pin) { setError('Şifrə yanlışdır'); setDigits(['', '', '', '']); refs[0].current?.focus(); return; }

    setJoining(true);
    try {
      await joinRoom(room.roomId, user);
      saveRoomToHistory(user.uid, room.roomId);
      onSuccess();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center px-4">
      <motion.div
        className="card-noir p-8 w-full max-w-xs text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="w-14 h-14 rounded-2xl bg-crimson-500/20 flex items-center justify-center mx-auto mb-4">
          <Lock size={24} className="text-crimson-400" />
        </div>
        <h2 className="font-display text-xl font-bold text-white mb-1">Otaq Şifrəsi</h2>
        <p className="text-gray-500 text-sm mb-6">
          <span className="text-white font-medium">{room.hostName}</span> tərəfindən yaradılmış otağa daxil olmaq üçün 4 rəqəmli şifrəni daxil et
        </p>

        <div className="flex justify-center gap-3 mb-4">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={refs[i]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={e => handleDigit(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              onFocus={e => e.target.select()}
              className={`w-12 h-14 text-center text-2xl font-bold rounded-xl border bg-noir-700 text-white focus:outline-none transition-colors ${
                error ? 'border-red-500' : d ? 'border-crimson-500' : 'border-noir-500 focus:border-crimson-400'
              }`}
            />
          ))}
        </div>

        {error && (
          <p className="text-red-400 text-sm mb-3">{error}</p>
        )}

        <Button
          onClick={handleSubmit}
          loading={joining}
          disabled={digits.join('').length < 4}
          className="w-full"
        >
          Daxil ol
        </Button>

        <div className="flex items-center gap-2 mt-4">
          <Avatar src={user?.photoURL} name={user?.displayName} size="sm" />
          <span className="text-gray-500 text-xs">{user?.displayName} olaraq daxil olursan</span>
        </div>
      </motion.div>
    </div>
  );
}

// ─── PIN idarəetmə (host üçün) ───────────────────────────────────
function PinManager({ room }) {
  const [pin, setPin]           = useState(room.pin || '');
  const [showPin, setShowPin]   = useState(false);
  const [saving, setSaving]     = useState(false);

  function generatePin() {
    const p = String(Math.floor(1000 + Math.random() * 9000));
    setPin(p);
  }

  async function save() {
    if (pin && pin.length !== 4) { toast.error('PIN 4 rəqəm olmalıdır'); return; }
    setSaving(true);
    try {
      await setRoomPin(room.roomId, pin || null);
      toast.success(pin ? 'PIN quruldu!' : 'PIN silindi!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card-noir p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lock size={14} className="text-gray-400" />
          <span className="text-sm font-semibold text-white">Otaq Şifrəsi</span>
        </div>
        <button
          onClick={generatePin}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
        >
          <RefreshCw size={11} /> Avtomatik yarat
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <div className="relative flex-1">
          <input
            type={showPin ? 'text' : 'password'}
            value={pin}
            onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="4 rəqəm"
            className="w-full bg-noir-700 border border-noir-600 rounded-xl px-4 py-2.5 text-white text-center font-mono text-xl tracking-widest focus:outline-none focus:border-crimson-500 transition-colors pr-10"
          />
          <button
            onClick={() => setShowPin(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            {showPin ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        <Button
          onClick={save}
          loading={saving}
          size="sm"
          variant={pin ? 'primary' : 'ghost'}
          className="w-full sm:w-auto"
        >
          {room.pin ? 'Yenilə' : 'Qur'}
        </Button>
      </div>

      {room.pin && (
        <div className="bg-green-900/20 border border-green-800/40 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Aktivdir — oyunçulara söylə:</p>
          <p className="font-mono text-2xl font-bold text-green-400 tracking-widest">{room.pin}</p>
        </div>
      )}

      {!room.pin && (
        <p className="text-xs text-gray-600 text-center">Şifrə yoxdur — link ilə gələn hər kəs birbaşa qoşulur</p>
      )}
    </div>
  );
}

// ─── DEV paneli (yalnız development) ─────────────────────────────
function DevPanel({ room, onQuickStart }) {
  const [busy, setBusy] = useState(false);
  const fakeCount   = room.players.filter(p => p.isFake).length;
  const maxPlayers  = room.config?.maxPlayers || 8;
  const fillTo      = Math.max(maxPlayers, 2);

  async function add(count) {
    setBusy(true);
    try {
      await addFakePlayers(room.roomId, count);
      toast.success(`${count} bot əlavə edildi`);
    } catch (e) { toast.error(e.message); }
    finally { setBusy(false); }
  }

  async function fill() {
    const need = fillTo - room.players.length;
    if (need <= 0) { toast('Otaq artıq doludur', { icon: '✅' }); return; }
    await add(need);
  }

  async function clear() {
    setBusy(true);
    try {
      await clearFakePlayers(room.roomId);
      toast.success('Botlar silindi');
    } catch (e) { toast.error(e.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="rounded-2xl border border-dashed border-amber-600/50 bg-amber-950/20 p-4 space-y-3">
      <div className="flex items-center gap-2">
        <FlaskConical size={14} className="text-amber-400" />
        <span className="text-sm font-semibold text-amber-300">Developer Paneli</span>
        <span className="ml-auto text-xs text-amber-500/70 font-mono">{fakeCount} bot</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Button onClick={() => add(1)} disabled={busy} variant="ghost" size="sm" className="!border-amber-700/40 !text-amber-200">
          <UserPlus size={13} /> +1
        </Button>
        <Button onClick={() => add(3)} disabled={busy} variant="ghost" size="sm" className="!border-amber-700/40 !text-amber-200">
          <UserPlus size={13} /> +3
        </Button>
        <Button onClick={fill} disabled={busy} variant="ghost" size="sm" className="!border-amber-700/40 !text-amber-200">
          Doldur ({fillTo})
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button onClick={clear} disabled={busy || fakeCount === 0} variant="ghost" size="sm" className="!border-red-800/40 !text-red-300">
          <Trash2 size={13} /> Botları sil
        </Button>
        <Button onClick={() => onQuickStart(fill)} disabled={busy} size="sm" className="!bg-amber-600 hover:!bg-amber-500">
          <Play size={13} /> Doldur & Başlat
        </Button>
      </div>

      <p className="text-[11px] text-amber-600/60 leading-snug">
        Bu panel yalnız development mühitində görünür. Botlar fake oyunçulardır — rol paylanır, öldürülə bilir.
      </p>
    </div>
  );
}

// ─── Əsas LobbyPage ─────────────────────────────────────────────
function LobbyPage() {
  const { roomId }               = useParams();
  const { user }                 = useAuth();
  const { room, loading, error } = useRoom(roomId);
  const navigate                 = useNavigate();
  const [starting, setStarting]  = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const [removing, setRemoving]         = useState(false);
  const [autoJoining, setAutoJoining]   = useState(false);
  const autoJoinedRef                   = useRef(false);

  useEffect(() => {
    if (room?.status === 'playing') {
      navigate(`/room/${roomId}/game`);
    }
  }, [room?.status, roomId, navigate]);

  // Otaqda olduğu təsdiqləndikdə history-ə yaz + lazım gəlsə auto-join
  useEffect(() => {
    if (!room || !user) return;
    const isMember = room.players.some(p => p.uid === user.uid);
    const isHost   = room.hostId === user.uid;

    if (isMember || isHost) {
      saveRoomToHistory(user.uid, roomId);
      return;
    }

    // Member deyil, host deyil → auto-join (PIN yoxdursa)
    if (autoJoinedRef.current) return;
    if (!user.displayName) return; // displayName yüklənənə qədər gözlə
    if (room.pin) return;

    autoJoinedRef.current = true;
    setAutoJoining(true);
    joinRoom(roomId, user)
      .then(() => saveRoomToHistory(user.uid, roomId))
      .catch(e => toast.error(e.message))
      .finally(() => setAutoJoining(false));
  }, [room, user, roomId]);

  if (loading || autoJoining) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center">
      <LoadingSpinner text={autoJoining ? 'Qoşulur...' : 'Otaq yüklənir...'} />
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center text-red-400 text-center px-4">
      <div>
        <p className="text-2xl mb-2">😕</p>
        <p>{error}</p>
        <Link to="/home" className="text-crimson-400 text-sm mt-4 block">Ana səhifəyə qayıt</Link>
      </div>
    </div>
  );

  if (!room) return null;

  const isMember = room.players.some(p => p.uid === user?.uid);
  const isHost   = room.hostId === user?.uid;

  // PIN olan otağa member olmayan (və host olmayan) user → PIN ekranı
  if (!isMember && !isHost && room.pin) {
    return (
      <PinEntry
        room={room}
        user={user}
        onSuccess={() => {}} // onSnapshot avtomatik update edəcək
      />
    );
  }

  const totalRoles   = Object.values(room.config?.roles || {}).reduce((s, v) => s + v, 0);
  const citizenCount = Math.max(0, room.players.length - totalRoles);
  const totalCards   = totalRoles + citizenCount;
  const canStart     = totalCards === room.players.length && room.players.length >= 2;

  async function handleStart() {
    if (!canStart) return;
    setStarting(true);
    try {
      await startGame(roomId, room.players, room.config);
      toast.success('Oyun başladı!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setStarting(false);
    }
  }

  async function handleQuickStart(fillFn) {
    setStarting(true);
    try {
      await fillFn();
      // Firestore-dan ən son players siyahısını oxuyub başlat
      const { doc, getDoc } = await import('firebase/firestore');
      const { db } = await import('../services/firebase');
      const snap = await getDoc(doc(db, 'rooms', roomId));
      const fresh = snap.data();
      if (fresh.players.length < 2) {
        toast.error('Ən azı 2 oyunçu lazımdır');
        return;
      }
      await startGame(roomId, fresh.players, fresh.config);
      toast.success('Test oyunu başladı!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setStarting(false);
    }
  }

  async function handleModeChange(mode) {
    try {
      await updateMode(roomId, mode);
    } catch (e) {
      toast.error(e.message);
    }
  }

  async function handleRemovePlayer() {
    if (!removeTarget) return;
    setRemoving(true);
    try {
      await leaveRoom(roomId, removeTarget.uid);
      toast.success(`${removeTarget.name} otaqdan çıxarıldı.`);
      setRemoveTarget(null);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setRemoving(false);
    }
  }

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Otaq Lobbi</h1>
          <p className="text-gray-500 text-sm font-mono">{roomId}</p>
        </div>
        <div className="flex items-center gap-1.5 text-green-400 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Canlı
        </div>
      </div>

      <div className="space-y-4">
        <ShareLink roomId={roomId} />

        <div className="card-noir p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
            Oyunçular ({room.players.length})
          </p>
          <div className="space-y-2">
            {/* Host — ayrıca, oyunçu deyil */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 p-3 bg-noir-700 rounded-xl border border-gold-500/30"
            >
              <Avatar src={room.hostPhoto} name={room.hostName} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{room.hostName}</p>
              </div>
              <div className="flex items-center gap-1 text-gold-400 text-xs">
                <span>👑</span>
                <span>Aparıcı</span>
              </div>
            </motion.div>

            {room.players.map((p, i) => (
              <PlayerSlot
                key={p.uid}
                player={p}
                isHost={false}
                index={i + 1}
                onRemove={
                  isHost ? () => setRemoveTarget(p) : undefined
                }
              />
            ))}
          </div>
        </div>

        {isHost && (
          <>
            {import.meta.env.DEV && (
              <DevPanel room={room} onQuickStart={handleQuickStart} />
            )}

            <PinManager room={room} />

            <div className="card-noir p-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Oyun Modu</p>
              <div className="grid grid-cols-2 gap-2">
                {['live', 'app'].map(m => (
                  <button
                    key={m}
                    onClick={() => handleModeChange(m)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      room.mode === m
                        ? 'border-crimson-500 bg-crimson-500/10 text-crimson-300'
                        : 'border-noir-600 text-gray-400 hover:border-noir-500'
                    }`}
                  >
                    {m === 'live' ? <><Radio size={14} /> Canlı Aparıcı</> : <><Settings size={14} /> App İdarəsi</>}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {room.mode === 'live'
                  ? 'Aparıcı oyunu öz həsabından idarə edir'
                  : 'Bütün fazalar app üzərindən avtomatik idarə olunur'}
              </p>
            </div>

            <RoomConfig room={room} />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={handleStart}
                loading={starting}
                disabled={!canStart}
                size="lg"
                className="w-full"
              >
                Oyunu Başlat
              </Button>
              {!canStart && (
                <p className="text-center text-xs text-gray-500 mt-2">
                  Kart sayı ({totalCards}) oyunçu sayına ({room.players.length}) bərabər olmalıdır
                </p>
              )}
            </motion.div>
          </>
        )}

        {!isHost && (
          <div className="card-noir p-6 text-center">
            <div className="flex justify-center gap-1 mb-3">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-crimson-500"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>
            <p className="text-gray-300 font-medium">Host oyunu başlatmasını gözləyirsən...</p>
            <p className="text-gray-600 text-sm mt-1">{room.players.length} oyunçu qoşulub</p>
          </div>
        )}
      </div>

      <Modal open={!!removeTarget} onClose={() => setRemoveTarget(null)}>
        <div className="text-center mb-4">
          <div className="w-12 h-12 rounded-full bg-red-900/30 flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">⚠️</span>
          </div>
          <h3 className="font-semibold text-white mb-1">Oyunçunu çıxar?</h3>
          <p className="text-gray-400 text-sm">
            <span className="text-white font-medium">{removeTarget?.name}</span> otaqdan çıxarılacaq.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setRemoveTarget(null)} variant="ghost" className="flex-1">
            Ləğv et
          </Button>
          <Button onClick={handleRemovePlayer} loading={removing} variant="danger" className="flex-1">
            Çıxar
          </Button>
        </div>
      </Modal>
    </PageWrapper>
  );
}

export default LobbyPage;
