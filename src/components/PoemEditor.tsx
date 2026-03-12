import React, { useState } from 'react';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { Send, Loader2, X } from 'lucide-react';
import { db } from '../firebase';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'motion/react';

interface PoemEditorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PoemEditor({ isOpen, onClose }: PoemEditorProps) {
  const { user, profile } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    setLoading(true);
    try {
      await addDoc(collection(db, 'poems'), {
        title,
        content,
        authorId: user.uid,
        authorName: profile.displayName || user.displayName || 'Poeta',
        status: 'published',
        createdAt: Timestamp.now(),
      });
      setTitle('');
      setContent('');
      onClose();
    } catch (err) {
      console.error('Erro ao publicar:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-stone-900">Nova Poesia</h2>
              <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8">
              <input
                type="text"
                placeholder="Título do seu verso..."
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-3xl font-serif font-bold text-stone-900 placeholder:text-stone-300 border-none focus:ring-0 mb-6 p-0"
              />
              <textarea
                placeholder="Deixe as palavras fluírem..."
                required
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full text-lg font-serif italic text-stone-700 placeholder:text-stone-300 border-none focus:ring-0 resize-none p-0"
              />

              <div className="mt-8 flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !title || !content}
                  className="px-8 py-3 bg-stone-900 text-white font-medium rounded-xl hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                  Publicar Verso
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
