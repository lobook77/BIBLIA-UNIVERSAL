import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Profile({ onNavigate, onLogout }: { onNavigate: (page: string) => void, onLogout: () => void }) {
  const [userName, setUserName] = useState('Usuário Convidado');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userName);
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('Português');
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showUserGuide, setShowUserGuide] = useState(false);
  
  // Contact Form States
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactSubject, setContactSubject] = useState('Suporte Geral');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showChaptersModal, setShowChaptersModal] = useState(false);
  const [showMedalsModal, setShowMedalsModal] = useState(false);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Initialize dark mode from system preference or local storage if implemented
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Pre-fill name in contact form when opened
  useEffect(() => {
    if (showContactForm) {
      if (userName && userName !== 'Usuário Convidado') {
        setContactName(userName);
      }
    }
  }, [showContactForm, userName]);

  const handleSaveProfile = () => {
    setUserName(tempName);
    setIsEditing(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans relative">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">Meu Perfil</h1>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6 pb-24">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="size-24 rounded-full bg-primary/10 flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-xl relative overflow-hidden">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-primary text-5xl">person</span>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-white dark:bg-slate-700 p-1.5 rounded-full shadow-md border border-slate-100 dark:border-slate-600 text-primary cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">photo_camera</span>
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold">{userName}</h2>
            <p className="text-slate-500 text-sm">Membro desde Fev 2026</p>
          </div>
          <button 
            onClick={() => {
              setTempName(userName);
              setIsEditing(true);
            }}
            className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Editar Perfil
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => setShowStreakModal(true)}
            className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="block text-2xl font-bold text-primary">12</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Dias Seguidos</span>
          </button>
          <button 
            onClick={() => setShowChaptersModal(true)}
            className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="block text-2xl font-bold text-emerald-500">45</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Capítulos</span>
          </button>
          <button 
            onClick={() => setShowMedalsModal(true)}
            className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="block text-2xl font-bold text-amber-500">8</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Medalhas</span>
          </button>
        </div>

        {/* Settings List */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Notifications Toggle */}
          <button 
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined text-lg">notifications</span>
              </div>
              <span className="font-medium text-sm">Notificações</span>
            </div>
            <div className={`w-10 h-6 rounded-full relative transition-colors ${notificationsEnabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}>
              <motion.div 
                layout
                className="absolute top-1 size-4 bg-white rounded-full shadow-sm"
                animate={{ left: notificationsEnabled ? 20 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </div>
          </button>

          {/* Appearance Toggle */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                <span className="material-symbols-outlined text-lg">palette</span>
              </div>
              <span className="font-medium text-sm">Modo Escuro</span>
            </div>
            <div className={`w-10 h-6 rounded-full relative transition-colors ${isDarkMode ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}>
              <motion.div 
                layout
                className="absolute top-1 size-4 bg-white rounded-full shadow-sm"
                animate={{ left: isDarkMode ? 20 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </div>
          </button>

          {/* Language Selector */}
          <button 
            onClick={() => setShowLanguageModal(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600">
                <span className="material-symbols-outlined text-lg">language</span>
              </div>
              <span className="font-medium text-sm">Idioma</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-xs font-medium">{language}</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </div>
          </button>

          {/* Help Modal Trigger */}
          <button 
            onClick={() => setShowHelpModal(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600">
                <span className="material-symbols-outlined text-lg">help</span>
              </div>
              <span className="font-medium text-sm">Ajuda e Suporte</span>
            </div>
            <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
          </button>
        </div>

        <button 
          onClick={() => setShowLogoutModal(true)}
          className="w-full p-4 text-red-500 font-bold text-sm bg-red-50 dark:bg-red-900/10 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
        >
          Sair da Conta
        </button>
      </main>

      <AnimatePresence>
        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <div className="text-center mb-6">
                <div className="size-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-3 text-red-500">
                  <span className="material-symbols-outlined text-2xl">logout</span>
                </div>
                <h3 className="text-lg font-bold">Sair da Conta?</h3>
                <p className="text-sm text-slate-500 mt-1">Você precisará fazer login novamente para acessar seus dados.</p>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    setShowLogoutModal(false);
                    onLogout();
                  }}
                  className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors"
                >
                  Sair
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Edit Profile Modal */}
        {isEditing && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <h3 className="text-lg font-bold mb-4">Editar Perfil</h3>
              <div className="space-y-4">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="size-20 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-2 border-slate-200 dark:border-slate-700">
                      {profileImage ? (
                        <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <span className="material-symbols-outlined text-4xl">person</span>
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-md hover:bg-primary/90 transition-colors"
                    >
                      <span className="material-symbols-outlined text-xs">edit</span>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome de Exibição</label>
                  <input 
                    type="text" 
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveProfile}
                    className="flex-1 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Salvar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Streak Modal */}
        {showStreakModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowStreakModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <div className="text-center mb-6">
                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">local_fire_department</span>
                </div>
                <h3 className="text-xl font-bold">12 Dias Seguidos!</h3>
                <p className="text-sm text-slate-500 mt-1">Você está mantendo uma ótima constância na leitura da Bíblia.</p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Meta Semanal</span>
                  <span className="text-xs font-bold text-primary">5/7 Dias</span>
                </div>
                <div className="flex justify-between gap-1">
                  {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
                    <div key={i} className={`flex-1 h-8 rounded-md flex items-center justify-center text-[10px] font-bold ${i < 5 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                      {day}
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => setShowStreakModal(false)}
                className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
              >
                Continuar Assim!
              </button>
            </motion.div>
          </div>
        )}

        {/* Chapters Modal */}
        {showChaptersModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowChaptersModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <div className="text-center mb-6">
                <div className="size-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-3 text-emerald-500">
                  <span className="material-symbols-outlined text-3xl">menu_book</span>
                </div>
                <h3 className="text-xl font-bold">45 Capítulos Lidos</h3>
                <p className="text-sm text-slate-500 mt-1">Seu progresso através das escrituras.</p>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-slate-400">history</span>
                    <div className="text-left">
                      <p className="text-sm font-bold">Gênesis 3</p>
                      <p className="text-[10px] text-slate-500">Lido hoje</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">Completo</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-slate-400">history</span>
                    <div className="text-left">
                      <p className="text-sm font-bold">Gênesis 2</p>
                      <p className="text-[10px] text-slate-500">Lido ontem</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">Completo</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-slate-400">history</span>
                    <div className="text-left">
                      <p className="text-sm font-bold">Gênesis 1</p>
                      <p className="text-[10px] text-slate-500">Lido há 2 dias</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">Completo</span>
                </div>
              </div>

              <button 
                onClick={() => setShowChaptersModal(false)}
                className="w-full py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}

        {/* Medals Modal */}
        {showMedalsModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMedalsModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10 max-h-[80vh] overflow-y-auto"
            >
              <div className="text-center mb-6">
                <div className="size-16 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-3 text-amber-500">
                  <span className="material-symbols-outlined text-3xl">military_tech</span>
                </div>
                <h3 className="text-xl font-bold">Suas Conquistas</h3>
                <p className="text-sm text-slate-500 mt-1">8 medalhas desbloqueadas em sua jornada.</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { icon: 'auto_stories', color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30', label: 'Leitor Iniciante' },
                  { icon: 'local_fire_department', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30', label: '7 Dias Seguidos' },
                  { icon: 'favorite', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30', label: 'Amante da Palavra' },
                  { icon: 'share', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30', label: 'Evangelista' },
                  { icon: 'school', color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30', label: 'Estudioso' },
                  { icon: 'lock', color: 'text-slate-400', bg: 'bg-slate-100 dark:bg-slate-800', label: 'Bloqueado' },
                ].map((medal, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className={`size-14 rounded-full ${medal.bg} flex items-center justify-center ${medal.color}`}>
                      <span className="material-symbols-outlined text-2xl">{medal.icon}</span>
                    </div>
                    <span className="text-[10px] font-bold text-center leading-tight">{medal.label}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowMedalsModal(false)}
                className="w-full py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}

        {/* Language Modal */}
        {showLanguageModal && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLanguageModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <h3 className="text-lg font-bold mb-4">Selecionar Idioma</h3>
              <div className="space-y-2">
                {['Português', 'English', 'Español'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setShowLanguageModal(false);
                    }}
                    className={`w-full p-4 rounded-xl flex items-center justify-between transition-colors ${language === lang ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  >
                    {lang}
                    {language === lang && <span className="material-symbols-outlined">check</span>}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setShowLanguageModal(false)}
                className="w-full mt-4 py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Cancelar
              </button>
            </motion.div>
          </div>
        )}

        {/* Help Modal */}
        {showHelpModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelpModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative z-10"
            >
              <div className="text-center mb-6">
                <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3 text-slate-500">
                  <span className="material-symbols-outlined text-2xl">support_agent</span>
                </div>
                <h3 className="text-lg font-bold">Precisa de Ajuda?</h3>
                <p className="text-sm text-slate-500 mt-1">Nossa equipe está disponível para auxiliar em sua jornada.</p>
              </div>
              
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    setShowHelpModal(false);
                    setContactSubject('Suporte Técnico');
                    setContactSuccess(false);
                    setShowContactForm(true);
                  }}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors text-left border border-slate-100 dark:border-slate-800 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-primary">chat</span>
                  <div>
                    <span className="text-sm font-semibold block text-slate-900 dark:text-slate-100">Falar com Suporte</span>
                    <span className="text-[10px] text-slate-500 block">Enviar mensagem direta no app</span>
                  </div>
                </button>
                
                <button 
                  onClick={() => {
                    setShowHelpModal(false);
                    setShowUserGuide(true);
                  }}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors text-left border border-slate-100 dark:border-slate-800 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-primary">menu_book</span>
                  <div>
                    <span className="text-sm font-semibold block text-slate-900 dark:text-slate-100">Guia do Usuário</span>
                    <span className="text-[10px] text-slate-500 block">Aprenda a usar o aplicativo</span>
                  </div>
                </button>
                
                <button 
                  onClick={() => {
                    setShowHelpModal(false);
                    setContactSubject('Contato Geral');
                    setContactSuccess(false);
                    setShowContactForm(true);
                  }}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors text-left border border-slate-100 dark:border-slate-800 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-primary">mail</span>
                  <div>
                    <span className="text-sm font-semibold block text-slate-900 dark:text-slate-100">Enviar E-mail</span>
                    <span className="text-[10px] text-slate-500 block">Fale direto com lobook77@gmail.com</span>
                  </div>
                </button>
              </div>

              <button 
                onClick={() => setShowHelpModal(false)}
                className="w-full mt-6 py-3 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-xs uppercase tracking-wider cursor-pointer"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}

        {/* User Guide Modal */}
        {showUserGuide && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowUserGuide(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative z-10 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">menu_book</span>
                  <h3 className="text-lg font-bold">Guia do Usuário</h3>
                </div>
                <button 
                  onClick={() => setShowUserGuide(false)}
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-5 pr-1 text-sm scrollbar-thin">
                <div>
                  <h4 className="font-bold text-primary text-sm mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">home</span>
                    1. Tela Inicial & Comerciais
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    Navegue pelas principais novidades, devocionais diários, versículos em destaque e comerciais dos patrocinadores.
                  </p>
                  <div className="mt-2 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
                    <p className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">admin_panel_settings</span>
                      Como Editar Comerciais / Anúncios:
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Clique no botão <strong>"Painel de Anúncios"</strong> no final da página inicial. Insira a senha de administrador <strong>55782</strong>. No painel, você poderá preencher todos os dados do comercial e fazer upload de fotos diretamente do seu computador!
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-primary text-sm mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">menu_book</span>
                    2. Leitor Bíblico Inteligente
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    Acesse todos os livros da Bíblia Sagrada de forma rápida e organizada:
                  </p>
                  <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <li>Selecione o Livro e o Capítulo desejado no topo.</li>
                    <li>Clique em qualquer versículo para abrir o menu de ações adicionais, marque como favorito ou compartilhe.</li>
                    <li>Sua leitura é salva automaticamente para acompanhar as suas medalhas e metas do perfil!</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-primary text-sm mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">psychology</span>
                    3. Mentor Teológico IA
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    Tire dúvidas teológicas profundas de forma interativa com a nossa inteligência artificial integrada:
                  </p>
                  <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <li>Faça perguntas sobre interpretação bíblica, contexto histórico ou aplicação prática de versículos.</li>
                    <li>Receba respostas ricas fundamentadas em teologia clássica e fiel às escrituras.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-primary text-sm mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">map</span>
                    4. Mapas e Arqueologia Bíblica
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    Explore as evidências históricas e geográficas sagradas visualmente:
                  </p>
                  <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <li>Veja descobertas arqueológicas bíblicas catalogadas com fotos, detalhes e relevância histórica.</li>
                    <li>Use os Mapas Bíblicos interativos para visualizar rotas antigas e os locais onde ocorreram os eventos bíblicos.</li>
                  </ul>
                </div>

                <div className="bg-primary/5 dark:bg-primary/10 p-3 rounded-xl border border-primary/20 text-center">
                  <p className="text-xs font-bold text-primary">Precisa de suporte adicional?</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Nossa equipe de suporte está pronta para te atender. Envie um email para:
                  </p>
                  <a 
                    href="mailto:lobook77@gmail.com" 
                    className="inline-block mt-2 text-xs font-bold text-primary hover:underline bg-white dark:bg-slate-800 px-3.5 py-1.5 rounded-full border border-primary/20"
                  >
                    lobook77@gmail.com
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mt-4 flex gap-2">
                <button 
                  onClick={() => {
                    setShowUserGuide(false);
                    setShowHelpModal(true);
                  }}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-xs flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  Menu de Suporte
                </button>
                <button 
                  onClick={() => setShowUserGuide(false)}
                  className="flex-1 py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-colors text-xs flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">done</span>
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Contact Form Modal */}
        {showContactForm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactForm(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md p-6 shadow-2xl relative z-10 max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">mail</span>
                  <h3 className="text-lg font-bold">Enviar E-mail / Suporte</h3>
                </div>
                <button 
                  onClick={() => setShowContactForm(false)}
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              {!contactSuccess ? (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitting(true);
                    setTimeout(() => {
                      setContactSubmitting(false);
                      setContactSuccess(true);
                    }, 1200);
                  }}
                  className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-1">
                    Não consegue abrir seu aplicativo de e-mail? Sem problemas! Envie sua dúvida ou sugestão diretamente por aqui, ou copie o e-mail oficial abaixo.
                  </p>

                  {/* Copy Email Helper Bar */}
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-250 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">E-mail de Contato</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">lobook77@gmail.com</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText('lobook77@gmail.com');
                        setCopiedEmail(true);
                        setTimeout(() => setCopiedEmail(false), 2000);
                      }}
                      className="px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-primary flex items-center gap-1 transition-all shadow-sm shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-xs">
                        {copiedEmail ? 'check_circle' : 'content_copy'}
                      </span>
                      {copiedEmail ? 'Copiado!' : 'Copiar E-mail'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Assunto *
                    </label>
                    <select
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold cursor-pointer"
                    >
                      <option value="Suporte Técnico">Suporte Técnico / Erros no App</option>
                      <option value="Contato Geral">Contato Geral / Parcerias</option>
                      <option value="Financeiro">Comerciais / Patrocínios</option>
                      <option value="Dúvida">Dúvida Teológica / Sugestão</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Seu Nome *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex: Lucas Ferreira"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Seu E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Ex: lucas@email.com"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Sua Mensagem *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Descreva detalhadamente o que você precisa..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold resize-none"
                    />
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowContactForm(false)}
                      className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="flex-1 py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-colors text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-70"
                    >
                      {contactSubmitting ? (
                        <>
                          <span className="animate-spin border-2 border-white border-t-transparent rounded-full size-3.5" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-sm">send</span>
                          Enviar Mensagem
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4 animate-in fade-in duration-250">
                  <div className="size-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
                    <span className="material-symbols-outlined text-3xl">check_circle</span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Mensagem Enviada!</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 px-4 leading-relaxed">
                      Sua mensagem sobre <strong className="text-primary">{contactSubject}</strong> foi registrada com sucesso! Retornaremos para o endereço <strong>{contactEmail}</strong> o mais rápido possível.
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 text-left max-w-sm mx-auto">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-primary">mail</span>
                      Cópia enviada para:
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold select-all bg-white dark:bg-slate-900/60 px-2 py-1 rounded border border-slate-200/50 dark:border-slate-800">
                      lobook77@gmail.com
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2">
                      Dica: Se preferir, você também pode nos contatar enviando um e-mail direto da sua caixa de entrada pessoal.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setShowContactForm(false);
                        setContactName('');
                        setContactEmail('');
                        setContactMessage('');
                        setContactSuccess(false);
                      }}
                      className="w-full py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-colors text-xs cursor-pointer shadow-sm"
                    >
                      Fechar Janela
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
        <button onClick={() => onNavigate('archaeology')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">map</span>
          <span className="text-[10px] font-bold tracking-wide">Mapas</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
          <span className="text-[10px] font-bold tracking-wide">Perfil</span>
        </button>
      </nav>
    </div>
  );
}
