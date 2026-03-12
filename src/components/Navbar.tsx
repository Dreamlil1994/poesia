import React from 'react';
import { Link } from 'react-router-dom';
import { Feather, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const { user, profile, isAdmin, signOut } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-stone-900 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <Feather size={20} />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-stone-900">Verso & Voz</span>
        </Link>

        <div className="flex items-center gap-4">
          {isAdmin && (
            <Link 
              to="/admin" 
              className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
              title="Painel Admin"
            >
              <Shield size={20} />
            </Link>
          )}
          
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-2 text-stone-700 hover:text-stone-900">
                <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center overflow-hidden">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={16} />
                  )}
                </div>
                <span className="hidden sm:inline text-sm font-medium">{profile?.displayName || user.displayName}</span>
              </Link>
              <button 
                onClick={() => signOut()}
                className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-4 py-2 text-stone-600 text-sm font-medium hover:text-stone-900 transition-colors"
              >
                Entrar
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors"
              >
                Cadastrar
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
