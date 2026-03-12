import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Poem, UserProfile } from '../types';
import { Trash2, CheckCircle, XCircle, Users, FileText, Shield } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AdminDashboard() {
  const [poems, setPoems] = useState<Poem[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [activeTab, setActiveTab] = useState<'poems' | 'users'>('poems');

  useEffect(() => {
    const qPoems = query(collection(db, 'poems'), orderBy('createdAt', 'desc'));
    const unsubPoems = onSnapshot(qPoems, (snapshot) => {
      setPoems(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Poem)));
    });

    const qUsers = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubUsers = onSnapshot(qUsers, (snapshot) => {
      setUsers(snapshot.docs.map(d => ({ ...d.data() } as UserProfile)));
    });

    return () => {
      unsubPoems();
      unsubUsers();
    };
  }, []);

  const handleDeletePoem = async (id: string) => {
    if (confirm('Deseja realmente excluir esta poesia?')) {
      await deleteDoc(doc(db, 'poems', id));
    }
  };

  const toggleUserRole = async (user: UserProfile) => {
    const newRole = user.role === 'admin' ? 'client' : 'admin';
    if (confirm(`Mudar cargo de ${user.displayName} para ${newRole}?`)) {
      await updateDoc(doc(db, 'users', user.uid), { role: newRole });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white">
          <Shield size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold text-stone-900">Painel de Controle</h1>
          <p className="text-stone-500 text-sm">Gerencie usuários e publicações da plataforma.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-8 border-b border-stone-200">
        <button
          onClick={() => setActiveTab('poems')}
          className={`pb-4 px-4 text-sm font-medium transition-all relative ${
            activeTab === 'poems' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText size={18} />
            Poesias ({poems.length})
          </div>
          {activeTab === 'poems' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900" />}
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-4 px-4 text-sm font-medium transition-all relative ${
            activeTab === 'users' ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <Users size={18} />
            Usuários ({users.length})
          </div>
          {activeTab === 'users' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900" />}
        </button>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
        {activeTab === 'poems' ? (
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">Título</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">Autor</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {poems.map((poem) => (
                <tr key={poem.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-stone-900">{poem.title}</td>
                  <td className="px-6 py-4 text-stone-600">{poem.authorName}</td>
                  <td className="px-6 py-4 text-stone-500 text-sm">
                    {format(poem.createdAt.toDate(), "dd 'de' MMM, yyyy", { locale: ptBR })}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDeletePoem(poem.id)}
                      className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">Usuário</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">E-mail</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider">Cargo</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.map((user) => (
                <tr key={user.uid} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-stone-900">{user.displayName}</td>
                  <td className="px-6 py-4 text-stone-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      user.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => toggleUserRole(user)}
                      className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                      title="Alternar Cargo"
                    >
                      {user.role === 'admin' ? <XCircle size={18} /> : <CheckCircle size={18} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
