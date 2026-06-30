import React, { useState } from 'react';

const LOCATIONS = [
  {
    id: 'jerusalem',
    name: 'Jerusalém (Cidade de Davi)',
    description: 'Fortificações em pedra calcária, o canal de Siloé e a expansão do Monte Moriá.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfmmyS_otv5HcPDmppSjKqe6tTolmt68gI70Nqq3pjeB3DWhHBAZnGhssMGXxMQ3BOlsPGxsOWVgyFyu6ReDyDaFVVILZluVPzEnEBjSYMglOlioJUENKKrtwkzbgMR6LlghzdURRxP11AW_F21vkzsG9PJ1usvImJHvrhuSTHX9_RUCmZiF-rnxN13YNwYwHJrb9PQDs8BiwwgRq3suQav76fCgBIoYkXdYvYQOkClqdQE5EdR9Pw5Amp20MVfLY4hbVSk6UFH0HS',
    modernName: 'Jerusalém Moderna',
    coords: '31.7683° N, 35.2137° E'
  },
  {
    id: 'sinai',
    name: 'Monte Sinai (Horebe)',
    description: 'O local da entrega das Tábuas da Lei. Descrito como um monte fumegante cercado por deserto.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfmmyS_otv5HcPDmppSjKqe6tTolmt68gI70Nqq3pjeB3DWhHBAZnGhssMGXxMQ3BOlsPGxsOWVgyFyu6ReDyDaFVVILZluVPzEnEBjSYMglOlioJUENKKrtwkzbgMR6LlghzdURRxP11AW_F21vkzsG9PJ1usvImJHvrhuSTHX9_RUCmZiF-rnxN13YNwYwHJrb9PQDs8BiwwgRq3suQav76fCgBIoYkXdYvYQOkClqdQE5EdR9Pw5Amp20MVfLY4hbVSk6UFH0HS',
    modernName: 'Jabal Musa',
    coords: 'Península do Sinai, Egito'
  },
  {
    id: 'capernaum',
    name: 'Cafarnaum',
    description: 'Cidade de Jesus, local da sinagoga e da casa de Pedro.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfmmyS_otv5HcPDmppSjKqe6tTolmt68gI70Nqq3pjeB3DWhHBAZnGhssMGXxMQ3BOlsPGxsOWVgyFyu6ReDyDaFVVILZluVPzEnEBjSYMglOlioJUENKKrtwkzbgMR6LlghzdURRxP11AW_F21vkzsG9PJ1usvImJHvrhuSTHX9_RUCmZiF-rnxN13YNwYwHJrb9PQDs8BiwwgRq3suQav76fCgBIoYkXdYvYQOkClqdQE5EdR9Pw5Amp20MVfLY4hbVSk6UFH0HS',
    modernName: 'Kfar Nahum',
    coords: 'Galileia, Israel'
  },
  {
    id: 'megiddo',
    name: 'Megido (Armagedom)',
    description: 'Antiga cidade fortaleza com vista para o Vale de Jezreel. Local profético da batalha final.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfmmyS_otv5HcPDmppSjKqe6tTolmt68gI70Nqq3pjeB3DWhHBAZnGhssMGXxMQ3BOlsPGxsOWVgyFyu6ReDyDaFVVILZluVPzEnEBjSYMglOlioJUENKKrtwkzbgMR6LlghzdURRxP11AW_F21vkzsG9PJ1usvImJHvrhuSTHX9_RUCmZiF-rnxN13YNwYwHJrb9PQDs8BiwwgRq3suQav76fCgBIoYkXdYvYQOkClqdQE5EdR9Pw5Amp20MVfLY4hbVSk6UFH0HS',
    modernName: 'Tel Megiddo',
    coords: 'Norte de Israel'
  }
];

export default function Archaeology({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'locations' | 'maps'>('locations');
  const [isListening, setIsListening] = useState(false);

  const [selectedItem, setSelectedItem] = useState<any>(null);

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

  const filteredLocations = LOCATIONS.filter(location => 
    location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    location.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    location.modernName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const MAPS = [
    { id: 'paul-journeys', title: 'Viagens Missionárias de Paulo', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Saint_Paul_First_Missionary_Journey_Map-pt.svg/1200px-Saint_Paul_First_Missionary_Journey_Map-pt.svg.png' },
    { id: 'exodus', title: 'O Êxodo do Egito', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Exodus_map.jpg/800px-Exodus_map.jpg' },
    { id: 'tribes', title: 'As 12 Tribos de Israel', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/12_Tribes_of_Israel_Map.svg/800px-12_Tribes_of_Israel_Map.svg.png' }
  ];

  const filteredMaps = MAPS.filter(map => 
    map.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-primary/10 px-4 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <button className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">arrow_back</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight">Arqueologia Bíblica</h1>
          </div>
          <button 
            className="p-2 rounded-full hover:bg-primary/5 text-primary cursor-pointer"
            onClick={() => alert('Informações sobre locais arqueológicos bíblicos.')}
          >
            <span className="material-symbols-outlined">info</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full p-4 space-y-6 pb-24">
        {/* Search Bar */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text" 
            placeholder={activeTab === 'locations' ? "Pesquisar cidade, monte ou vale..." : "Pesquisar mapas..."}
            className="w-full bg-white dark:bg-slate-900 border-none rounded-xl py-3.5 pl-12 pr-24 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 focus:ring-2 focus:ring-primary outline-none"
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
              className={`flex items-center justify-center size-10 rounded-lg shadow-sm active:scale-95 transition-all cursor-pointer ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary'}`}
              onClick={handleMicClick}
            >
              <span className="material-symbols-outlined text-xl">{isListening ? 'mic_off' : 'mic'}</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 pb-1">
          <button 
            onClick={() => setActiveTab('locations')}
            className={`pb-3 border-b-2 font-bold text-sm px-2 transition-colors ${activeTab === 'locations' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Locais Sagrados
          </button>
          <button 
            onClick={() => setActiveTab('maps')}
            className={`pb-3 border-b-2 font-bold text-sm px-2 transition-colors ${activeTab === 'maps' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Mapas Interativos
          </button>
        </div>

        {/* Content Grid */}
        <section className="space-y-6">
          {activeTab === 'locations' ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Exploração Geográfica</h2>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                  {searchTerm ? `${filteredLocations.length} Locais` : 'Destaques'}
                </span>
              </div>

              <div className="grid gap-6">
                {filteredLocations.length > 0 ? (
                  filteredLocations.map((location) => (
                    <div 
                      key={location.id} 
                      className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group cursor-pointer hover:shadow-md transition-all"
                      onClick={() => setSelectedItem(location)}
                    >
                      <div className="h-48 overflow-hidden relative">
                        <img 
                          src={location.image} 
                          alt={location.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                          <div className="text-white">
                            <h3 className="font-bold text-xl leading-tight">{location.name}</h3>
                            <p className="text-xs opacity-90 flex items-center gap-1 mt-1">
                              <span className="material-symbols-outlined text-sm">location_on</span>
                              {location.modernName}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                            {location.coords}
                          </span>
                          <button 
                            className="text-primary hover:bg-primary/10 p-1.5 rounded-full transition-colors cursor-pointer"
                            onClick={(e) => { e.stopPropagation(); setSelectedItem(location); }}
                          >
                            <span className="material-symbols-outlined">visibility</span>
                          </button>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {location.description}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-500">
                    <span className="material-symbols-outlined text-4xl mb-2 opacity-50">location_off</span>
                    <p>Nenhum local encontrado para "{searchTerm}"</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Mapas Históricos</h2>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                  {searchTerm ? `${filteredMaps.length} Mapas` : `${MAPS.length} Mapas Disponíveis`}
                </span>
              </div>
              
              <div className="grid gap-4">
                {filteredMaps.length > 0 ? (
                  filteredMaps.map(map => (
                    <div 
                      key={map.id} 
                      className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                      onClick={() => setSelectedItem(map)}
                    >
                      <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3 relative">
                         <img src={map.image} alt={map.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                         <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/0 transition-colors">
                            <span className="material-symbols-outlined text-white text-4xl drop-shadow-lg opacity-80 group-hover:scale-110 transition-transform">map</span>
                         </div>
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100">{map.title}</h3>
                      <button className="mt-2 text-xs font-bold text-primary flex items-center gap-1">
                        Explorar Mapa <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-500">
                    <span className="material-symbols-outlined text-4xl mb-2 opacity-50">map</span>
                    <p>Nenhum mapa encontrado para "{searchTerm}"</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setSelectedItem(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
            <div className="relative aspect-video bg-black">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.name || selectedItem.title} 
                className="w-full h-full object-contain"
              />
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{selectedItem.name || selectedItem.title}</h2>
              {selectedItem.modernName && (
                <div className="flex items-center gap-2 text-slate-500 mb-4">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span className="text-sm font-medium">{selectedItem.modernName}</span>
                  {selectedItem.coords && (
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded ml-2">
                      {selectedItem.coords}
                    </span>
                  )}
                </div>
              )}
              {selectedItem.description && (
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                  {selectedItem.description}
                </p>
              )}
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg font-medium transition-colors"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
        <button onClick={() => onNavigate('study')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">search</span>
          <span className="text-[10px] font-bold tracking-wide">Busca</span>
        </button>
        <button onClick={() => onNavigate('archaeology')} className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
          <span className="text-[10px] font-bold tracking-wide">Mapas</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold tracking-wide">Perfil</span>
        </button>
      </nav>
    </div>
  );
}
