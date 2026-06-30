import React, { useState } from 'react';

const DICTIONARY_ENTRIES = [
  {
    id: 'logos',
    term: 'Logos',
    pronunciation: '/ˈlɒɡɒs, ˈloʊɡɒs/',
    strongs: 'G3056',
    greek: 'λόγος',
    hebrew: 'דָּבָר',
    definition: 'No pensamento grego, significa tanto o pensamento em si quanto a palavra que o expressa. No contexto bíblico (João 1:1), refere-se à Segunda Pessoa da Trindade, a Palavra Encarnada.',
    tags: ['Substantivo Masculino', 'Cristologia', 'Soteriologia']
  },
  {
    id: 'agape',
    term: 'Agape',
    pronunciation: '/ˈæɡəpi/',
    strongs: 'G26',
    greek: 'ἀγάπη',
    hebrew: 'אַהֲבָה',
    definition: 'Amor incondicional, voluntário e sacrificial. É o amor de Deus pela humanidade e o amor que os cristãos são chamados a ter uns pelos outros.',
    tags: ['Substantivo Feminino', 'Teologia', 'Ética']
  },
  {
    id: 'ecclesia',
    term: 'Ecclesia',
    pronunciation: '/ɪˈkliːziə/',
    strongs: 'G1577',
    greek: 'ἐκκλησία',
    hebrew: 'קָהָל',
    definition: 'Assembleia de cidadãos chamados para fora. No Novo Testamento, refere-se à comunidade dos crentes, a Igreja, tanto local quanto universal.',
    tags: ['Substantivo Feminino', 'Eclesiologia', 'Comunidade']
  },
  {
    id: 'pneuma',
    term: 'Pneuma',
    pronunciation: '/ˈnjuːmə/',
    strongs: 'G4151',
    greek: 'πνεῦμα',
    hebrew: 'רוּחַ',
    definition: 'Sopro, vento, espírito. Usado para se referir ao Espírito Santo, ao espírito humano ou a seres espirituais (anjos/demônios).',
    tags: ['Substantivo Neutro', 'Pneumatologia', 'Antropologia']
  }
];

const OUTLINES = [
  {
    id: 'colossenses-1',
    title: 'A Supremacia de Cristo em Colossenses',
    description: 'Uma análise detalhada de Colossenses 1:15-20 focando na divindade e preeminência de Cristo sobre toda a criação.',
    category: 'Expositivo',
    duration: '45 min',
    level: 'Avançado',
    content: `
      **Texto Base:** Colossenses 1:15-20

      **Introdução:**
      Paulo escreve aos Colossenses para combater heresias que diminuíam a pessoa de Cristo. Ele apresenta um dos hinos cristológicos mais profundos do Novo Testamento.

      **I. Cristo, a Imagem do Deus Invisível (v. 15)**
      1. A revelação perfeita de Deus.
      2. O primogênito sobre toda a criação (preeminência, não criação).

      **II. Cristo, o Agente da Criação (v. 16-17)**
      1. Tudo foi criado *por* Ele e *para* Ele.
      2. Ele é antes de todas as coisas (Eternidade).
      3. Nele tudo subsiste (Sustentador do Universo).

      **III. Cristo, o Cabeça da Igreja (v. 18)**
      1. A igreja como Seu corpo.
      2. O primogênito dentre os mortos (Ressurreição).

      **Conclusão:**
      Cristo deve ter a primazia em todas as coisas. Nossa vida, adoração e teologia devem ser Cristo-cêntricas.
    `
  },
  {
    id: 'oracao-persistente',
    title: 'O Poder da Oração Persistente',
    description: 'Esboço rápido para reuniões de oração baseado na parábola do juiz injusto.',
    category: 'Curto',
    duration: '15 min',
    level: 'Iniciante',
    content: `
      **Texto Base:** Lucas 18:1-8

      **Introdução:**
      Jesus conta uma parábola para mostrar que devemos orar sempre e nunca desanimar.

      **I. O Dever de Orar Sempre (v. 1)**
      1. A oração não é opcional, é vital.
      2. O perigo do desânimo espiritual.

      **II. O Exemplo da Viúva (v. 2-5)**
      1. Ela tinha uma necessidade real.
      2. Ela não tinha recursos, apenas persistência.
      3. Ela venceu a relutância do juiz pela insistência.

      **III. A Bondade de Deus vs. O Juiz Injusto (v. 6-8)**
      1. Se um juiz mau atende, quanto mais nosso Pai bondoso?
      2. Deus fará justiça aos seus escolhidos.

      **Conclusão:**
      A fé é demonstrada pela oração persistente. Quando o Filho do Homem vier, encontrará fé na terra?
    `
  },
  {
    id: 'salmo-23',
    title: 'O Senhor é o Meu Pastor',
    description: 'Conforto e provisão divina em tempos de incerteza.',
    category: 'Temático',
    duration: '30 min',
    level: 'Intermediário',
    content: `
      **Texto Base:** Salmo 23

      **Introdução:**
      O Salmo mais conhecido da Bíblia oferece consolo profundo para a alma cansada.

      **I. A Provisão do Pastor (v. 1-3)**
      1. "Nada me faltará": Satisfação plena.
      2. Pastos verdes e águas tranquilas: Descanso e refrigério.
      3. Refrigera a alma: Restauração espiritual.

      **II. A Proteção do Pastor (v. 4)**
      1. O vale da sombra da morte: Realidade do sofrimento.
      2. "Tu estás comigo": A presença que dissipa o medo.
      3. Vara e cajado: Disciplina e direção.

      **III. A Presença do Pastor (v. 5-6)**
      1. Mesa no deserto: Honra diante dos inimigos.
      2. Cálice transbordante: Alegria abundante.
      3. Bondade e misericórdia: A escolta divina eterna.

      **Conclusão:**
      Porque o Senhor é nosso Pastor, temos tudo o que precisamos, agora e para sempre.
    `
  }
];

export default function StudyCenter({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOutline, setSelectedOutline] = useState<typeof OUTLINES[0] | null>(null);
  const [outlineFilter, setOutlineFilter] = useState('Todos');
  const [activeTab, setActiveTab] = useState<'dictionary' | 'outlines'>('dictionary');
  
  const [isListening, setIsListening] = useState(false);

  const handleMicClick = () => {
    // @ts-ignore - SpeechRecognition types are not available in all environments
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Seu navegador não suporta reconhecimento de voz.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };

    recognition.start();
  };

  const filteredEntries = DICTIONARY_ENTRIES.filter(entry => 
    entry.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.strongs.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.greek.includes(searchTerm) ||
    entry.hebrew.includes(searchTerm)
  );

  const filteredOutlines = OUTLINES.filter(outline => 
    outlineFilter === 'Todos' || outline.category === outlineFilter
  );

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
      {/* Header & Branding */}
      <header className="bg-white dark:bg-slate-900 border-b border-primary/10 px-4 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="material-symbols-outlined text-primary text-3xl">search</span>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight">Pesquisa</h1>
              <p className="text-[10px] uppercase tracking-widest text-primary/60 font-bold">Dicionário & Esboços</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              className="p-2 rounded-full hover:bg-primary/5 text-slate-600 dark:text-slate-400 cursor-pointer"
              onClick={() => onNavigate('profile')}
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full p-4 space-y-6 pb-24">
        {/* Search & Voice Section */}
        <section className="space-y-4">
          <div className="relative group">
            <button 
              className="absolute inset-y-0 left-0 pl-4 flex items-center cursor-pointer"
              onClick={() => {
                // Trigger search logic if needed, currently it's real-time
                // Maybe focus the input?
                document.getElementById('search-input')?.focus();
              }}
            >
              <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            </button>
            <input 
              id="search-input"
              className="block w-full pl-11 pr-24 py-4 bg-white dark:bg-slate-900 border-none rounded-xl shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 focus:ring-2 focus:ring-primary text-base outline-none" 
              placeholder={activeTab === 'dictionary' ? "Pesquisar termo, verso ou grego/hebraico..." : "Pesquisar esboços..."}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              )}
              <button 
                className={`flex items-center justify-center size-12 rounded-lg shadow-lg active:scale-95 transition-all cursor-pointer ${isListening ? 'bg-red-500 text-white animate-pulse shadow-red-500/30' : 'bg-primary text-white shadow-primary/30'}`}
                onClick={handleMicClick}
              >
                <span className="material-symbols-outlined">{isListening ? 'mic_off' : 'mic'}</span>
              </button>
            </div>
          </div>
          <p className="text-xs text-center text-slate-500">Toque no microfone para busca por voz inteligente</p>
        </section>

        {/* Tab Navigation */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button 
            onClick={() => setActiveTab('dictionary')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'dictionary' ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Dicionário
          </button>
          <button 
            onClick={() => setActiveTab('outlines')}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'outlines' ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Esboços
          </button>
        </div>

        {activeTab === 'dictionary' && (
          <section className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">Dicionário Teológico AI</h2>
              <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded">
                {searchTerm ? `${filteredEntries.length} Resultados` : 'Resultado Recente'}
              </span>
            </div>
            
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry) => (
                <div key={entry.id} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-extrabold text-primary">{entry.term}</h3>
                      <p className="text-slate-500 italic text-sm">{entry.pronunciation}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-400 block uppercase">Strong's</span>
                      <span className="text-primary font-mono font-bold">{entry.strongs}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-50 dark:border-slate-800">
                    <div className="space-y-1 border-r border-slate-100 dark:border-slate-800">
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Origem Grega</p>
                      <p className="text-2xl font-serif text-slate-800 dark:text-slate-200 italic font-serif">{entry.greek}</p>
                    </div>
                    <div className="space-y-1 pl-2">
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Origem Hebraica (Equiv.)</p>
                      <p className="text-2xl font-serif text-slate-800 dark:text-slate-200 font-serif" dir="rtl">{entry.hebrew}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-bold text-primary">Definição:</span> {entry.definition}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {entry.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-1 bg-background-light dark:bg-slate-800 rounded font-medium">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-50">search_off</span>
                <p>Nenhum termo encontrado para "{searchTerm}"</p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'outlines' && (
          <section className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">Esboços de Pregação</h2>
              {!selectedOutline && (
                <button 
                  className="text-primary text-sm font-bold flex items-center gap-1 cursor-pointer"
                  onClick={() => setOutlineFilter('Todos')}
                >
                  Ver todos <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              )}
            </div>

            {selectedOutline ? (
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm animate-in slide-in-from-right-4">
                <button 
                  onClick={() => setSelectedOutline(null)}
                  className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary mb-4 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Voltar para lista
                </button>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-[10px] font-bold text-primary uppercase bg-primary/5 px-2 py-0.5 rounded">{selectedOutline.category}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{selectedOutline.level}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{selectedOutline.duration}</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">{selectedOutline.title}</h3>
                <p className="text-slate-500 italic mb-6 border-l-2 border-primary/30 pl-3">{selectedOutline.description}</p>

                <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line">
                  {selectedOutline.content}
                </div>

                <div className="mt-8 flex gap-3">
                  <button className="flex-1 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">download</span>
                    Baixar PDF
                  </button>
                  <button className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold py-3 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">share</span>
                    Compartilhar
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Category Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                  {['Todos', 'Curto', 'Profundo', 'Expositivo', 'Temático'].map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setOutlineFilter(cat)}
                      className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-all ${
                        outlineFilter === cat 
                          ? 'bg-primary text-white shadow-md shadow-primary/20' 
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary/30'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Outline Cards */}
                <div className="space-y-3">
                  {filteredOutlines.length > 0 ? (
                    filteredOutlines.map(outline => (
                      <div 
                        key={outline.id}
                        onClick={() => setSelectedOutline(outline)}
                        className="group bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 transition-all cursor-pointer hover:shadow-md hover:shadow-primary/5"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            outline.category === 'Expositivo' ? 'text-primary bg-primary/5' :
                            outline.category === 'Curto' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' :
                            'text-amber-600 bg-amber-50 dark:bg-amber-900/20'
                          }`}>
                            {outline.category}
                          </span>
                          <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">bookmark</span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">{outline.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{outline.description}</p>
                        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-50 dark:border-slate-800">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                            <span className="material-symbols-outlined text-sm">schedule</span> {outline.duration}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                            <span className="material-symbols-outlined text-sm">layers</span> {outline.level}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-slate-500 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                      <p className="text-sm">Nenhum esboço encontrado nesta categoria.</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {/* Dashboard Grid (Quick Access) - Only show on Dictionary tab or if we want it always */}
        {activeTab === 'dictionary' && (
          <section className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-primary/5 rounded-2xl p-4 flex flex-col justify-between border border-primary/10 group cursor-pointer hover:bg-primary transition-all" onClick={() => onNavigate('reader')}>
              <span className="material-symbols-outlined text-primary text-3xl group-hover:text-white transition-colors">auto_stories</span>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-white transition-colors">Bíblia Online</h5>
                <p className="text-[10px] text-slate-500 group-hover:text-white/70 transition-colors">66 Livros, Múltiplas Versões</p>
              </div>
            </div>
            <div 
              className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 flex flex-col justify-between border border-transparent group cursor-pointer hover:bg-primary transition-all"
              onClick={() => {
                setSearchTerm(''); // Clear search to show all
                document.getElementById('search-input')?.focus();
                // Optional: You could filter by a tag like 'Original' if you added it to entries
                alert('O Léxico Interlinear completo está sendo digitalizado. Por enquanto, explore os termos chave no Dicionário abaixo.');
              }}
            >
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400 text-3xl group-hover:text-white transition-colors">translate</span>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-white transition-colors">Léxico Original</h5>
                <p className="text-[10px] text-slate-500 group-hover:text-white/70 transition-colors">Hebraico e Grego</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-20">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold tracking-wide">Home</span>
        </button>
        <button onClick={() => onNavigate('reader')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">menu_book</span>
          <span className="text-[10px] font-bold tracking-wide">Bíblia</span>
        </button>
        <button onClick={() => onNavigate('study')} className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
          <span className="text-[10px] font-bold tracking-wide">Busca</span>
        </button>
        <button onClick={() => onNavigate('archaeology')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">map</span>
          <span className="text-[10px] font-bold tracking-wide">Mapas</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold tracking-wide">Perfil</span>
        </button>
      </nav>

      {/* Floating Branding Watermark (Optional for Mobile feel) */}
      <div className="fixed bottom-24 right-4 pointer-events-none opacity-20">
        <p className="text-[8px] font-black uppercase tracking-[0.2em] -rotate-90 origin-right text-primary">Japan Cortes Religioso</p>
      </div>
    </div>
  );
}
