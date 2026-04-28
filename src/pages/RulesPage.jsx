import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROLES, TEAMS, RECOMMENDED_CONFIGS } from '../utils/roles';
import Badge from '../components/ui/Badge';

function RulesPage() {
  const [openRole, setOpenRole] = useState(null);

  const towns   = Object.values(ROLES).filter(r => r.team === 'town');
  const mafias  = Object.values(ROLES).filter(r => r.team === 'mafia');
  const neutrals = Object.values(ROLES).filter(r => r.team === 'neutral');

  return (
    <div className="min-h-screen bg-noir-900 pb-10">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-display text-2xl font-bold text-white">Oyun Qaydaları</h1>
        </div>

        <section className="card-noir p-4 mb-4">
          <h2 className="font-semibold text-white mb-2">🎭 Mafia nədir?</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Mafia — sosial deduktiv oyundur. Oyunçular iki qrupa bölünür: şəhərlilər (günahsızlar)
            və mafiya (cinayətkarlar). Şəhərlilər mafiya üzvlərini tapmağa, mafiya isə gizli qalmağa çalışır.
          </p>
        </section>

        <section className="card-noir p-4 mb-4">
          <h2 className="font-semibold text-white mb-3">🔄 Necə oynanır?</h2>
          <div className="space-y-3">
            {[
              { icon: '🌙', title: 'GECƏ FAZAsi', desc: 'Mafiya oyunçusu seçib öldürür. Digər xüsusi rollar gecə fəaliyyət göstərir.' },
              { icon: '☀️', title: 'GÜNDÜZ FAZAsi', desc: 'Bütün oyunçular müzakirə edir. Ən çox şübhəli oyunçu səslə çıxarılır.' },
              { icon: '🔁', title: 'DAVAM EDİR', desc: 'Bu proses birilər qazanana qədər davam edir.' },
            ].map(step => (
              <div key={step.title} className="flex gap-3">
                <span className="text-xl mt-0.5">{step.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-300 tracking-wider">{step.title}</p>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {[
          { label: 'Şəhər Rolları', roles: towns },
          { label: 'Mafia Rolları', roles: mafias },
          { label: 'Neytral Rollar', roles: neutrals },
        ].map(({ label, roles }) => (
          <section key={label} className="mb-4">
            <h2 className="font-semibold text-white mb-3">{label}</h2>
            <div className="space-y-2">
              {roles.map(role => (
                <div key={role.id} className="card-noir overflow-hidden">
                  <button
                    className="w-full flex items-center gap-3 p-4 text-left"
                    onClick={() => setOpenRole(openRole === role.id ? null : role.id)}
                  >
                    <span className="text-2xl">{role.emoji}</span>
                    <div className="flex-1">
                      <p className="font-medium text-white">{role.name}</p>
                      <p className="text-xs text-gray-500">{role.shortDesc}</p>
                    </div>
                    {openRole === role.id ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                  </button>

                  <AnimatePresence>
                    {openRole === role.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-noir-600"
                      >
                        <div className="p-4 space-y-3">
                          <p className="text-gray-400 text-sm">{role.description}</p>
                          {role.ability && (
                            <div className="bg-noir-700 rounded-lg p-3 text-sm">
                              <span className="text-white font-semibold">Güc: </span>
                              <span className="text-gray-300">{role.ability}</span>
                            </div>
                          )}
                          {role.importantNote && (
                            <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-lg p-3 text-sm text-yellow-300">
                              {role.importantNote}
                            </div>
                          )}
                          <div>
                            <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Qaydalar</p>
                            <ul className="space-y-1">
                              {role.rules?.map((r, i) => (
                                <li key={i} className="text-xs text-gray-400 flex gap-2">
                                  <span className="text-crimson-500">•</span>{r}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-green-900/20 rounded-lg p-3 text-xs text-green-400">
                            <span className="font-semibold text-green-300">Qazanma: </span>{role.winCondition}
                          </div>
                          <div className="bg-gold-500/10 rounded-lg p-3 text-xs text-gold-400">
                            <span className="font-semibold text-gold-300">İpucu: </span>{role.tips}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="card-noir p-4 mb-4">
          <h2 className="font-semibold text-white mb-3">🏆 Qazanma Şərtləri</h2>
          {Object.entries(TEAMS).map(([key, team]) => (
            <div key={key} className="flex items-start gap-3 mb-3">
              <Badge color={team.color}>{team.name}</Badge>
              <p className="text-gray-400 text-sm">{team.description}</p>
            </div>
          ))}
        </section>

        <section className="card-noir p-4">
          <h2 className="font-semibold text-white mb-3">⚙️ Tövsiyə Olunan Konfiqurasiyalar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-gray-400">
              <thead>
                <tr className="border-b border-noir-600">
                  <th className="text-left py-2 text-gray-500">Oyunçu</th>
                  <th className="py-2 text-red-400">Maf</th>
                  <th className="py-2 text-red-600">Don</th>
                  <th className="py-2 text-blue-400">Kom</th>
                  <th className="py-2 text-cyan-400">Həkim</th>
                  <th className="py-2 text-orange-400">Kami</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(RECOMMENDED_CONFIGS).map(([count, cfg]) => (
                  <tr key={count} className="border-b border-noir-700">
                    <td className="py-2 text-white font-semibold">{count}</td>
                    <td className="text-center py-2">{cfg.mafia}</td>
                    <td className="text-center py-2">{cfg.don_mafia}</td>
                    <td className="text-center py-2">{cfg.komissar}</td>
                    <td className="text-center py-2">{cfg.hekim}</td>
                    <td className="text-center py-2">{cfg.kamikaze}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Link to="/" className="block text-center text-gray-500 hover:text-gray-300 text-sm mt-6 transition-colors">
          ← Ana səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
}

export default RulesPage;
