import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { collection, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { db } from './firebase';
import { Poem } from './types';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import PoemCard from './components/PoemCard';
import PoemEditor from './components/PoemEditor';
import AdminDashboard from './components/AdminDashboard';
import { Feather, Plus, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

function Home({ onOpenAuth }: { onOpenAuth: (mode?: 'login' | 'register') => void }) {
  const [poems, setPoems] = useState<Poem[]>([]);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const q = query(collection(db, 'poems'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPoems(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Poem)));
    });
    return () => unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1920" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-medium tracking-widest uppercase mb-6 border border-white/20">
              <Sparkles size={12} className="text-amber-400" />
              Onde as palavras ganham vida
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
              A poesia é a alma <br /> em estado de <span className="italic text-amber-400">verso</span>.
            </h1>
            <p className="text-stone-300 text-lg md:text-xl font-serif italic mb-10 max-w-2xl mx-auto">
              "Escrever é um modo de falar sem ser interrompido."
            </p>
            {user ? (
              <button
                onClick={() => setIsEditorOpen(true)}
                className="px-8 py-4 bg-white text-stone-900 font-bold rounded-2xl hover:bg-stone-100 transition-all flex items-center gap-2 mx-auto shadow-xl shadow-white/10"
              >
                <Plus size={20} />
                Publicar meu Verso
              </button>
            ) : (
              <button
                onClick={() => onOpenAuth('register')}
                className="px-8 py-4 bg-white text-stone-900 font-bold rounded-2xl hover:bg-stone-100 transition-all flex items-center gap-2 mx-auto shadow-xl shadow-white/10"
              >
                Começar a Escrever
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Feed Section */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mb-2">Versos Recentes</h2>
            <p className="text-stone-500">Explore as últimas criações da nossa comunidade.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar poesias..." 
              className="pl-10 pr-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-900 outline-none w-full md:w-64"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {poems.map((poem, index) => (
            <motion.div
              key={poem.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <PoemCard poem={poem} />
            </motion.div>
          ))}
        </div>

        {poems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
            <Feather size={48} className="mx-auto text-stone-300 mb-4" />
            <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Ainda não há versos por aqui</h3>
            <p className="text-stone-500">Seja o primeiro a compartilhar sua inspiração.</p>
          </div>
        )}
      </section>

      <PoemEditor isOpen={isEditorOpen} onClose={() => setIsEditorOpen(false)} />
    </main>
  );
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useAuth();
  if (loading) return null;
  return isAdmin ? <>{children}</> : <Navigate to="/" />;
}

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-stone-50 selection:bg-stone-900 selection:text-white">
          <Navbar onOpenAuth={handleOpenAuth} />
          
          <Routes>
            <Route path="/" element={<Home onOpenAuth={handleOpenAuth} />} />
            <Route 
              path="/admin" 
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } 
            />
          </Routes>

          <AuthModal 
            isOpen={isAuthOpen} 
            onClose={() => setIsAuthOpen(false)} 
            initialMode={authMode}
          />

          <footer className="bg-white border-t border-stone-200 py-12">
            <div className="max-w-5xl mx-auto px-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center text-white">
                  <Feather size={16} />
                </div>
                <span className="font-serif font-bold text-stone-900">Verso & Voz</span>
              </div>
              <div className="flex justify-center gap-6 mb-8">
                <Link to="/" className="text-stone-500 hover:text-stone-900 text-sm">Início</Link>
                <Link to="/admin" className="text-stone-500 hover:text-stone-900 text-sm">Área do Administrador</Link>
                <button onClick={() => handleOpenAuth('register')} className="text-stone-500 hover:text-stone-900 text-sm">Criar Conta</button>
              </div>
              <p className="text-stone-400 text-sm">
                © {new Date().getFullYear()} Verso & Voz. Feito com poesia e código.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}
