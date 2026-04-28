import { Link, useNavigate } from 'react-router-dom';
import { LogOut, BookOpen } from 'lucide-react';
import { logout } from '../../services/auth.service';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../ui/Avatar';
import toast from 'react-hot-toast';

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
      toast.success('Çıxış edildi.');
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <nav className="flex items-center justify-between px-4 py-3 border-b border-noir-600 bg-noir-900/80 backdrop-blur-sm sticky top-0 z-40">
      <Link to="/home" className="font-display text-lg font-bold text-white hover:text-crimson-400 transition-colors">
        MAFİA
      </Link>
      <div className="flex items-center gap-3">
        <Link to="/rules" className="text-gray-400 hover:text-white transition-colors">
          <BookOpen size={18} />
        </Link>
        {user && (
          <>
            <Avatar src={user.photoURL} name={user.displayName} size="sm" />
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-crimson-400 transition-colors"
            >
              <LogOut size={18} />
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
