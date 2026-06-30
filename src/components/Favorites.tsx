import React from 'react';

export default function Favorites({ onNavigate }: { onNavigate: (page: string) => void }) {
  // Mock favorites data
  const favorites = [
    {
      id: '1',
      reference: 'João 3:16',
      text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.',
      date: '25/02/2026',
      color: 'bg-yellow-100 dark:bg-yellow-900/30'
    },
    {
      id: '2',
      reference: 'Salmos 23:1',
      text: 'O Senhor é o meu pastor, nada me faltará.',
      date: '24/02/2026',
      color: 'bg-emerald-100 dark:bg-emerald-900/30'
    },
    {
      id: '3',
      reference: 'Filipenses 4:13',
      text: 'Posso todas as coisas naquele que me fortalece.',
      date: '20/02/2026',
      color: 'bg-blue-100 dark:bg-blue-900/30'
    }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">Versículos Favoritos</h1>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-4 pb-24">
        {favorites.length > 0 ? (
          favorites.map(fav => (
            <div key={fav.id} className={`p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm ${fav.color}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-slate-900 dark:text-slate-100">{fav.reference}</span>
                <span className="text-[10px] text-slate-500">{fav.date}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 italic">"{fav.text}"</p>
              <div className="mt-3 flex justify-end gap-2">
                <button 
                  onClick={() => alert('Compartilhar versículo em breve!')}
                  className="p-2 text-slate-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">share</span>
                </button>
                <button 
                  onClick={() => alert('Remover favorito em breve!')}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">delete</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-500">
            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">favorite_border</span>
            <p>Você ainda não tem versículos favoritos.</p>
          </div>
        )}
      </main>
    </div>
  );
}
