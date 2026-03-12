import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Heart, MessageSquare, Share2, MoreHorizontal } from 'lucide-react';
import { Poem } from '../types';

interface PoemCardProps {
  poem: Poem;
}

export default function PoemCard({ poem }: PoemCardProps) {
  return (
    <article className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:shadow-stone-200/50 transition-all group">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 font-serif font-bold">
            {poem.authorName.charAt(0)}
          </div>
          <div>
            <h4 className="text-sm font-bold text-stone-900">{poem.authorName}</h4>
            <p className="text-xs text-stone-500">
              {formatDistanceToNow(poem.createdAt.toDate(), { addSuffix: true, locale: ptBR })}
            </p>
          </div>
        </div>
        <button className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-50 rounded-lg transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <h3 className="font-serif text-2xl font-bold text-stone-900 mb-4 group-hover:text-stone-700 transition-colors">
        {poem.title}
      </h3>
      
      <div className="prose prose-stone max-w-none mb-8">
        <p className="text-stone-700 leading-relaxed whitespace-pre-wrap font-serif italic">
          {poem.content}
        </p>
      </div>

      <div className="flex items-center justify-between pt-6 border-top border-stone-100">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-stone-400 hover:text-red-500 transition-colors">
            <Heart size={20} />
            <span className="text-xs font-medium">12</span>
          </button>
          <button className="flex items-center gap-2 text-stone-400 hover:text-stone-900 transition-colors">
            <MessageSquare size={20} />
            <span className="text-xs font-medium">4</span>
          </button>
        </div>
        <button className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-50 rounded-lg transition-colors">
          <Share2 size={20} />
        </button>
      </div>
    </article>
  );
}
