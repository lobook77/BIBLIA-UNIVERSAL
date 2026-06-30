import React, { useState, useRef, useEffect } from 'react';
import AIMentor from './AIMentor';

// Import generated commercial banner images
import bookstoreAdImg from '../assets/images/bookstore_ad_1782652740640.jpg';
import theologyCourseAdImg from '../assets/images/theology_course_ad_1782652756384.jpg';
import devotionalAppAdImg from '../assets/images/devotional_app_ad_1782652771909.jpg';
import holylandTourAdImg from '../assets/images/holyland_tour_ad_1782654024983.jpg';
import hymnalAppAdImg from '../assets/images/hymnal_app_ad_1782654038371.jpg';
import theologyLibAdImg from '../assets/images/theology_lib_ad_1782654052575.jpg';
import kidsBibleAdImg from '../assets/images/kids_bible_ad_1782654065425.jpg';
import counselingAdImg from '../assets/images/counseling_ad_1782654077981.jpg';

interface Ad {
  id: string;
  title: string;
  tag: string;
  tagBg: string;
  tagText: string;
  desc: string;
  longDesc: string;
  image: string;
  buttonText: string;
  linkText: string;
  promoCode?: string;
  benefits?: string[];
}

const DEFAULT_ADS: Ad[] = [
  {
    id: 'bookstore',
    title: 'Livraria Fé & Vida',
    tag: 'Patrocinado',
    tagBg: 'bg-amber-100 dark:bg-amber-900/30',
    tagText: 'text-amber-700 dark:text-amber-300',
    desc: 'As melhores Bíblias de Estudo, Harpas e literatura cristã com frete grátis para todo o Brasil.',
    longDesc: 'A Livraria Fé & Vida é a parceira oficial da Bíblia UNIVERSAL AI. Aqui você encontra um acervo riquíssimo para edificar a sua fé, desde Bíblias de estudo clássicas (Almeida Revista e Corrigida, NVI, King James) até comentários bíblicos profundos, devocionais diários e hinários. Aproveite nossa oferta exclusiva e receba frete grátis em qualquer compra!',
    image: bookstoreAdImg,
    buttonText: 'Ver Catálogo',
    linkText: 'www.livrariafeevida.com.br',
    promoCode: 'FEVIDA10',
    benefits: [
      'Até 40% de desconto em Bíblias de Estudo',
      'Frete Grátis sem valor mínimo de compra',
      'Brinde especial em compras acima de R$ 150',
      'Parcelamento em até 10x sem juros'
    ]
  },
  {
    id: 'theology',
    title: 'Curso de Teologia Online',
    tag: 'Formação',
    tagBg: 'bg-blue-100 dark:bg-blue-900/30',
    tagText: 'text-blue-700 dark:text-blue-300',
    desc: 'Aprofunde seu conhecimento bíblico e teológico com professores renomados. Matrículas com 50% OFF.',
    longDesc: 'Quer entender as escrituras sagradas em seu contexto histórico, linguístico e cultural original? O Curso de Teologia Online oferece módulos completos que vão do Gênesis ao Apocalipse, incluindo introdução ao Grego e Hebraico bíblicos, hermenêutica e teologia sistemática. Estude no seu próprio ritmo com certificado de conclusão reconhecido.',
    image: theologyCourseAdImg,
    buttonText: 'Saber Mais',
    linkText: 'www.teologiaonline.com.br',
    promoCode: 'TEOAI50',
    benefits: [
      'Aulas em vídeo 100% online + material em PDF',
      'Suporte direto de tutores e mestres em teologia',
      'Acesso vitalício ao conteúdo do curso',
      'Certificado de conclusão incluso sem taxas extras'
    ]
  },
  {
    id: 'devotional',
    title: 'Devocional Diário App',
    tag: 'Destaque',
    tagBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    tagText: 'text-emerald-700 dark:text-emerald-300',
    desc: 'Baixe nosso aplicativo parceiro para planos de leitura diários, orações e devocionais em família.',
    longDesc: 'Fortaleça sua comunhão diária com Deus usando o aplicativo Devocional Diário. Ele conta com meditações inspiradoras para cada dia do ano, área para diário de oração, notificações com versículos matinais e planos especiais voltados para casais, jovens e famílias. Tudo projetado com uma interface limpa e relaxante para o seu momento de intimidade.',
    image: devotionalAppAdImg,
    buttonText: 'Baixar Grátis',
    linkText: 'www.devocionaldiarioapp.com',
    promoCode: 'DEVOCIONALAI',
    benefits: [
      'Mais de 365 devocionais em áudio e texto',
      'Áudio binaural para momentos de oração profunda',
      'Compartilhamento rápido com redes e grupos',
      'Totalmente gratuito e sem anúncios intrusivos'
    ]
  },
  {
    id: 'holyland',
    title: 'Caravanas na Terra Santa',
    tag: 'Viagens',
    tagBg: 'bg-purple-100 dark:bg-purple-900/30',
    tagText: 'text-purple-700 dark:text-purple-300',
    desc: 'Uma viagem inesquecível a Israel, Egito e Jordânia. Roteiro histórico e arqueológico completo.',
    longDesc: 'Caminhe onde Jesus caminhou! Nossa caravana exclusiva para a Terra Santa oferece uma imersão teológica e histórica incomparável, liderada por guias especializados em arqueologia bíblica. Visite Jerusalém, o Mar da Galileia, o Rio Jordão, Cafarnaum e muito mais. Condições de pagamento facilitadas e grupos limitados.',
    image: holylandTourAdImg,
    buttonText: 'Reservar Vaga',
    linkText: 'www.caravanasterrasanta.com.br',
    promoCode: 'TERRASANTA2026',
    benefits: [
      'Hotéis 5 estrelas com regime de meia pensão',
      'Estudos bíblicos devocionais nos locais históricos',
      'Seguro viagem internacional premium incluso',
      'Guia bilíngue teólogo acompanhando toda a jornada'
    ]
  },
  {
    id: 'hymnal',
    title: 'Harpa Cristã & Cânticos',
    tag: 'Música',
    tagBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    tagText: 'text-indigo-700 dark:text-indigo-300',
    desc: 'Todos os hinos com cifras, partituras e áudios instrumentais offline em um único aplicativo.',
    longDesc: 'Adore ao Senhor em qualquer lugar! O aplicativo Harpa Cristã & Cânticos traz o hinário completo das principais igrejas cristãs do Brasil. Conte com player integrado com áudios de acompanhamento (piano, violão e orquestra), modo noturno para cultos noturnos, controle de tom musical e download offline de hinos e cifras.',
    image: hymnalAppAdImg,
    buttonText: 'Instalar App',
    linkText: 'www.harpaecanticos.com',
    promoCode: 'HARPAVIP',
    benefits: [
      'Acesso a mais de 640 hinos tradicionais',
      'Reprodução instrumental em alta definição offline',
      'Ajustador de tom automático para solistas',
      'Cifras completas para teclado, violão e baixo'
    ]
  },
  {
    id: 'theologylib',
    title: 'Biblioteca Teológica Digital',
    tag: 'Leitura',
    tagBg: 'bg-rose-100 dark:bg-rose-900/30',
    tagText: 'text-rose-700 dark:text-rose-300',
    desc: 'Milhares de e-books, comentários históricos e dicionários bíblicos em formato digital.',
    longDesc: 'A Biblioteca Teológica Digital é a maior plataforma de assinatura para estudantes da Palavra. Tenha acesso ilimitado aos grandes clássicos da história da igreja: Agostinho, Calvino, Lutero, Spurgeon e autores contemporâneos. Acompanha dicionário de grego/hebraico interativo integrado e ferramenta de anotações sincronizada.',
    image: theologyLibAdImg,
    buttonText: 'Testar Grátis',
    linkText: 'www.bibliotecateologica.com.br',
    promoCode: 'BIBLIOAI',
    benefits: [
      'Mais de 5.000 livros teológicos catalogados',
      'Dicionários e enciclopédias bíblicas inclusos',
      'Leitura ilimitada via tablet, e-reader ou celular',
      'Novos lançamentos acadêmicos adicionados semanalmente'
    ]
  },
  {
    id: 'kidsbible',
    title: 'Bíblia Kids Interativa',
    tag: 'Família',
    tagBg: 'bg-yellow-100 dark:bg-yellow-900/30',
    tagText: 'text-yellow-700 dark:text-yellow-300',
    desc: 'Ensine os caminhos do Senhor para seus filhos com histórias animadas, jogos e quizzes bíblicos.',
    longDesc: 'A Bíblia Kids Interativa é o recurso definitivo para o culto doméstico com crianças de 3 a 10 anos. São dezenas de animações lúdicas e fiéis às escrituras, que ajudam os pequenos a memorizarem princípios de amor, obediência, fé e generosidade. Inclui quizzes educativos e livros para colorir digitais.',
    image: kidsBibleAdImg,
    buttonText: 'Acessar Versão',
    linkText: 'www.bibliakidsapp.com.br',
    promoCode: 'KIDSAI',
    benefits: [
      'Histórias narradas com vozes de dubladores profissionais',
      'Jogos educativos que estimulam a memorização dos versículos',
      'Painel de progresso exclusivo para os pais acompanharem',
      'Totalmente livre de publicidade externa e compras no app'
    ]
  },
  {
    id: 'counseling',
    title: 'Aconselhamento Cristão',
    tag: 'Cuidado',
    tagBg: 'bg-teal-100 dark:bg-teal-900/30',
    tagText: 'text-teal-700 dark:text-teal-300',
    desc: 'Atendimento psicológico e apoio espiritual pastoral online, humanizado e com base na fé.',
    longDesc: 'Cuidar da mente e do espírito é essencial para uma vida abundante. O Aconselhamento Cristão oferece sessões online de terapia individual, de casal ou familiar com profissionais graduados em psicologia que compartilham dos valores cristãos e integram a cosmovisão bíblica ao processo de apoio emocional e superação de crises.',
    image: counselingAdImg,
    buttonText: 'Agendar Conversa',
    linkText: 'www.aconselhamentocristao.com',
    promoCode: 'CUIDADOAI',
    benefits: [
      'Sessões por videochamada seguras e criptografadas',
      'Profissionais devidamente registrados nos conselhos de classe',
      'Suporte pastoral de apoio interativo opcional',
      'Flexibilidade de horários, incluindo noites e fins de semana'
    ]
  },
  {
    id: 'archeology',
    title: 'Canal Arqueologia Bíblica',
    tag: 'Ciência',
    tagBg: 'bg-sky-100 dark:bg-sky-900/30',
    tagText: 'text-sky-700 dark:text-sky-300',
    desc: 'Documentários exclusivos e descobertas arqueológicas recentes que confirmam os relatos bíblicos.',
    longDesc: 'Descubra a história por trás dos textos! O Canal Arqueologia Bíblica é uma plataforma de streaming dedicada a documentários, entrevistas com cientistas, escavações em tempo real e recriações 3D de cidades antigas como Babilônia, Jericó e Pompeia. Uma ferramenta fantástica para enriquecer seu estudo individual ou aulas de escola dominical.',
    image: holylandTourAdImg,
    buttonText: 'Assinar Canal',
    linkText: 'www.arqueologiabiblica.tv',
    promoCode: 'DESCOBERTA25',
    benefits: [
      'Mais de 200 documentários exclusivos em Full HD',
      'Novidades mensais direto das escavações no Oriente Médio',
      'Artigos científicos traduzidos de fácil compreensão',
      'Acesso livre para uso em igrejas e grupos de estudo'
    ]
  }
];

const PRESET_IMAGES = [
  { label: 'Livraria (Bíblias & Café)', value: bookstoreAdImg },
  { label: 'Teologia (Livro & Tablet)', value: theologyCourseAdImg },
  { label: 'Devocional (Celular & Sol)', value: devotionalAppAdImg },
  { label: 'Terra Santa (Jerusalém)', value: holylandTourAdImg },
  { label: 'Hinário (Guitarra & Acústico)', value: hymnalAppAdImg },
  { label: 'Biblioteca Teológica', value: theologyLibAdImg },
  { label: 'Bíblia Infantil', value: kidsBibleAdImg },
  { label: 'Aconselhamento (Sala)', value: counselingAdImg }
];

const TAG_STYLE_OPTIONS = [
  { label: 'Destaque Ouro (Patrocinado)', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300' },
  { label: 'Destaque Azul (Formação)', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300' },
  { label: 'Destaque Verde (Destaque)', bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300' },
  { label: 'Destaque Roxo (Viagens)', bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300' },
  { label: 'Destaque Índigo (Música)', bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-300' },
  { label: 'Destaque Rosa (Leitura)', bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-700 dark:text-rose-300' },
  { label: 'Destaque Amarelo (Família)', bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300' },
  { label: 'Destaque Teal (Cuidado)', bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-300' },
  { label: 'Destaque Céu (Ciência)', bg: 'bg-sky-100 dark:bg-sky-900/30', text: 'text-sky-700 dark:text-sky-300' }
];

export default function Home({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [isMentorOpen, setIsMentorOpen] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Load and store ads locally for editability
  const [ads, setAds] = useState<Ad[]>(() => {
    const saved = localStorage.getItem('universal_bible_ads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading ads", e);
      }
    }
    return DEFAULT_ADS;
  });

  // Edit ad form state variables
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formTag, setFormTag] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formLongDesc, setFormLongDesc] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formCustomImage, setFormCustomImage] = useState('');
  const [formButtonText, setFormButtonText] = useState('');
  const [formLinkText, setFormLinkText] = useState('');
  const [formPromoCode, setFormPromoCode] = useState('');
  const [formBenefits, setFormBenefits] = useState('');
  const [formTagColorIndex, setFormTagColorIndex] = useState(0);
  const [imageSourceTab, setImageSourceTab] = useState<'upload' | 'preset' | 'custom'>('upload');

  // Sync edit form with selected advertisement
  useEffect(() => {
    if (editingAd) {
      setFormTitle(editingAd.title || '');
      setFormTag(editingAd.tag || '');
      setFormDesc(editingAd.desc || '');
      setFormLongDesc(editingAd.longDesc || '');
      const isPreset = PRESET_IMAGES.some(p => p.value === editingAd.image);
      if (isPreset) {
        setFormImage(editingAd.image || '');
        setFormCustomImage('');
        setImageSourceTab('preset');
      } else {
        if (editingAd.image && editingAd.image.startsWith('data:image/')) {
          setFormImage('upload');
          setFormCustomImage(editingAd.image || '');
          setImageSourceTab('upload');
        } else {
          setFormImage('custom');
          setFormCustomImage(editingAd.image || '');
          setImageSourceTab('custom');
        }
      }
      setFormButtonText(editingAd.buttonText || '');
      setFormLinkText(editingAd.linkText || '');
      setFormPromoCode(editingAd.promoCode || '');
      setFormBenefits(editingAd.benefits ? editingAd.benefits.join('\n') : '');
      const colorIdx = TAG_STYLE_OPTIONS.findIndex(opt => opt.bg === editingAd.tagBg);
      setFormTagColorIndex(colorIdx >= 0 ? colorIdx : 0);
    }
  }, [editingAd]);

  const handleSaveAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAd) return;

    const finalImage = (imageSourceTab === 'preset') ? formImage : formCustomImage;

    const updatedAd: Ad = {
      ...editingAd,
      title: formTitle,
      tag: formTag,
      tagBg: TAG_STYLE_OPTIONS[formTagColorIndex].bg,
      tagText: TAG_STYLE_OPTIONS[formTagColorIndex].text,
      desc: formDesc,
      longDesc: formLongDesc,
      image: finalImage || bookstoreAdImg,
      buttonText: formButtonText,
      linkText: formLinkText,
      promoCode: formPromoCode || undefined,
      benefits: formBenefits ? formBenefits.split('\n').map(b => b.trim()).filter(Boolean) : undefined,
    };

    const newAds = ads.map(a => a.id === editingAd.id ? updatedAd : a);
    setAds(newAds);
    localStorage.setItem('universal_bible_ads', JSON.stringify(newAds));
    
    if (selectedAd && selectedAd.id === editingAd.id) {
      setSelectedAd(updatedAd);
    }
    
    setEditingAd(null);
  };

  // Password protected commercial manager states
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isAdminManagerOpen, setIsAdminManagerOpen] = useState(false);

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === '55782') {
      setPasswordError('');
      setIsPasswordModalOpen(false);
      setAdminPasswordInput('');
      setIsAdminManagerOpen(true);
    } else {
      setPasswordError('Senha incorreta! Digite novamente.');
    }
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeAdIndex, setActiveAdIndex] = useState(0);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -316, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 316, behavior: 'smooth' });
    }
  };

  // Auto-play effect to rotate ads every 4.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If we are at the end, cycle back to start
        if (scrollLeft + clientWidth >= scrollWidth - 15) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 316, behavior: 'smooth' });
        }
      }
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Update active dot indicator based on the scrolling position
  const handleScrollEvent = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const index = Math.round(scrollLeft / 316);
      setActiveAdIndex(Math.min(ads.length - 1, Math.max(0, index)));
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
      <AIMentor isOpen={isMentorOpen} onClose={() => setIsMentorOpen(false)} />
      
      {/* Top Navigation / Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-background-light dark:bg-background-dark sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer" onClick={() => onNavigate('profile')}>
            <span className="material-symbols-outlined text-primary">person</span>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Bem-vindo</p>
            <h1 className="text-lg font-bold leading-tight">Olá, que a paz esteja com você</h1>
          </div>
        </div>
        <button 
          className="size-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          onClick={() => alert('Você não tem novas notificações.')}
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto pb-24">
        {/* Verse of the Day Card */}
        <section className="px-6 py-4">
          <div className="relative overflow-hidden rounded-xl bg-slate-900 aspect-[16/10] shadow-lg group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(15, 73, 189, 0.2), rgba(0, 0, 0, 0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBngM7V9-UsVR0gvUAeb_gd_i92FQ8_z-3hDLX08RubwujM-4cW4woUbrEq88pbV_eCujbxoKTI7AJ9DZrJ_mSsI-WcYRNyVZo20m0D4nPnZoLaVwJMr9fw_-AH5CAwueRop6FO-yjYNddjDMQ5y0JGOSo1n7VyzWDDsIdqVDCglawk0znT47LsIzeA49Nk8OZaB7faxPRXuSxOqjzUHi7YPRKMcpEFkU0QA5_QzaXG2j5aWo2wCbs7io_l6tgwiQiCQZz9qTy_6zd9')`
              }}
            >
            </div>
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-white text-sm">auto_awesome</span>
                <p className="text-white/80 text-xs font-bold uppercase tracking-[0.1em]">Versículo do Dia</p>
              </div>
              <h2 className="text-white text-2xl font-bold mb-2">João 3:16</h2>
              <p className="text-white/90 text-base leading-relaxed line-clamp-3 italic">
                "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna."
              </p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => onNavigate('reader')} className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors cursor-pointer">
                  Ler Capítulo
                </button>
                <button 
                  onClick={() => alert('Compartilhar versículo')}
                  className="p-2 bg-white/20 backdrop-blur-md text-white rounded-lg hover:bg-white/30 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testament Navigation */}
        <section className="px-6 py-6 grid grid-cols-2 gap-4">
          <button onClick={() => onNavigate('reader')} className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all group cursor-pointer text-center">
            <div className="size-14 rounded-full bg-primary/5 dark:bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-3xl">history_edu</span>
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-100">Antigo Testamento</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">39 Livros</span>
          </button>
          <button onClick={() => onNavigate('reader')} className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all group cursor-pointer text-center">
            <div className="size-14 rounded-full bg-primary/5 dark:bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-3xl">auto_stories</span>
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-100">Novo Testamento</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">27 Livros</span>
          </button>
        </section>

        {/* AI Mentor FAB */}
        <button 
          onClick={() => setIsMentorOpen(true)}
          className="fixed bottom-24 right-6 size-14 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg shadow-indigo-500/30 flex items-center justify-center z-50 hover:scale-105 active:scale-95 transition-all cursor-pointer animate-in zoom-in duration-300"
          title="MENTOR IA"
        >
          <span className="material-symbols-outlined text-3xl">graphic_eq</span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </button>

        {/* Recent Readings */}
        <section className="py-4">
          <div className="px-6 flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Leituras Recentes</h3>
            <button onClick={() => onNavigate('reader')} className="text-primary text-sm font-bold cursor-pointer hover:underline">Ver tudo</button>
          </div>
          <div className="flex gap-4 overflow-x-auto px-6 hide-scrollbar pb-2">
            {/* Genesis */}
            <div className="flex-none w-40 cursor-pointer" onClick={() => onNavigate('reader')}>
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 mb-2 shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-primary/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-primary font-black text-2xl opacity-40">GN</span>
                </div>
              </div>
              <p className="font-bold text-sm truncate">Gênesis</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[45%]"></div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">45%</span>
              </div>
            </div>
            {/* Salmos */}
            <div className="flex-none w-40 cursor-pointer" onClick={() => onNavigate('reader')}>
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 mb-2 shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 to-emerald-500/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-emerald-600 font-black text-2xl opacity-40">SL</span>
                </div>
              </div>
              <p className="font-bold text-sm truncate">Salmos</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[12%]"></div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">12%</span>
              </div>
            </div>
            {/* João */}
            <div className="flex-none w-40 cursor-pointer" onClick={() => onNavigate('reader')}>
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 mb-2 shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/30 to-amber-500/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-amber-600 font-black text-2xl opacity-40">JO</span>
                </div>
              </div>
              <p className="font-bold text-sm truncate">João</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[88%]"></div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">88%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions / Explore */}
        <section className="px-6 py-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">Explorar</h3>
          <div className="space-y-3">
            <button 
              onClick={() => onNavigate('favorites')}
              className="w-full flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="size-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-red-600">favorite</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">Versículos Favoritos</p>
                <p className="text-xs text-slate-500">12 versículos salvos</p>
              </div>
              <span className="material-symbols-outlined ml-auto text-slate-400">chevron_right</span>
            </button>
            <button 
              onClick={() => onNavigate('study')}
              className="w-full flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="size-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-purple-600">bookmark</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">Planos de Leitura</p>
                <p className="text-xs text-slate-500">Comece uma jornada hoje</p>
              </div>
              <span className="material-symbols-outlined ml-auto text-slate-400">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Espaço dos Parceiros - Carrossel Horizontal de Destaques (Mais de 8 parceiros) */}
        <section className="px-6 py-6 border-t border-slate-100 dark:border-slate-800/60 mt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">workspace_premium</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Parceiros & Destaques</h3>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 dark:text-slate-500">
              <span className="animate-pulse size-1.5 rounded-full bg-emerald-500"></span>
              Slide Automático
            </div>
          </div>
          
          <div className="relative group">
            {/* Left Scroll Arrow (Visible on hover on larger screens) */}
            <button 
              onClick={scrollLeft}
              className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 size-8 rounded-full bg-white/95 dark:bg-slate-800/95 shadow-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:scale-105 active:scale-95 transition-all md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
              aria-label="Anterior"
            >
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>

            {/* Scrollable Container */}
            <div 
              ref={scrollRef}
              onScroll={handleScrollEvent}
              className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {ads.map((ad, idx) => (
                <div 
                  key={ad.id} 
                  onClick={() => setSelectedAd(ad)}
                  className="w-[280px] sm:w-[300px] shrink-0 snap-start bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 hover:border-primary/50 dark:hover:border-primary/40 transition-all duration-300 rounded-xl overflow-hidden shadow-sm hover:shadow-md flex flex-col cursor-pointer relative group/ad"
                >
                  {/* Image banner overlaying the tag */}
                  <div className="relative h-32 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0">
                    <img 
                      src={ad.image} 
                      alt={ad.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/5"></div>
                    <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest ${ad.tagBg} ${ad.tagText} shadow-sm backdrop-blur-[2px]`}>
                      {ad.tag}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between min-h-[120px]">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-950 dark:text-white line-clamp-1 hover:text-primary transition-colors">
                        {ad.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed line-clamp-2">
                        {ad.desc}
                      </p>
                    </div>

                    {/* Footer within card */}
                    <div className="mt-3 pt-2.5 border-t border-slate-50 dark:border-slate-700/40 flex items-center justify-between">
                      <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 font-mono tracking-wider truncate max-w-[150px]">
                        {ad.linkText}
                      </span>
                      <span className="flex items-center gap-0.5 text-[11px] font-black text-primary">
                        {ad.buttonText}
                        <span className="material-symbols-outlined text-xs">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Scroll Arrow */}
            <button 
              onClick={scrollRight}
              className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 size-8 rounded-full bg-white/95 dark:bg-slate-800/95 shadow-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:scale-105 active:scale-95 transition-all md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
              aria-label="Próximo"
            >
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-1.5 mt-2">
            {ads.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (scrollRef.current) {
                    scrollRef.current.scrollTo({ left: idx * 316, behavior: 'smooth' });
                    setActiveAdIndex(idx);
                  }
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeAdIndex === idx 
                    ? 'bg-primary w-4' 
                    : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 w-1.5'
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Botão de Edição Protegido por Senha */}
          <div className="flex justify-center sm:justify-end mt-3">
            <button
              onClick={() => {
                setPasswordError('');
                setAdminPasswordInput('');
                setIsPasswordModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-500 bg-slate-100 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/20 active:scale-95 transition-all cursor-pointer border border-slate-200/50 dark:border-slate-700/60"
              title="Gerenciar Anúncios (Protegido por senha)"
            >
              <span className="material-symbols-outlined text-sm">lock</span>
              Painel de Anúncios
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-20">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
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
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold tracking-wide">Perfil</span>
        </button>
      </nav>

      {/* Modal de Detalhes do Patrocinador */}
      {selectedAd && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
          onClick={() => { setSelectedAd(null); setCopiedCode(false); }}
        >
          <div 
            className="w-full sm:max-w-md bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Image Cover */}
            <div className="relative h-48 w-full bg-slate-200 dark:bg-slate-800 shrink-0">
              <img 
                src={selectedAd.image} 
                alt={selectedAd.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
              
              {/* Close Button */}
              <button 
                onClick={() => { setSelectedAd(null); setCopiedCode(false); }}
                className="absolute top-4 right-4 size-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${selectedAd.tagBg} ${selectedAd.tagText} shadow-sm inline-block mb-1.5`}>
                  {selectedAd.tag}
                </span>
                <h3 className="text-xl font-black text-white leading-tight">
                  {selectedAd.title}
                </h3>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Sobre o Parceiro</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedAd.longDesc}
                </p>
              </div>

              {selectedAd.benefits && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Vantagens Exclusivas</h4>
                  <ul className="space-y-2">
                    {selectedAd.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                        <span className="material-symbols-outlined text-emerald-500 text-lg shrink-0 mt-0.5">check_circle</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedAd.promoCode && (
                <div className="p-4 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 flex flex-col items-center text-center">
                  <p className="text-xs text-primary dark:text-primary-light font-bold uppercase tracking-wider mb-1">Cupom Especial AI</p>
                  <div className="flex items-center gap-2 mt-1 w-full justify-center">
                    <code className="px-3 py-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-bold font-mono tracking-wider text-slate-800 dark:text-slate-200 min-w-[120px] select-all">
                      {selectedAd.promoCode}
                    </code>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(selectedAd.promoCode || '');
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="p-1.5 bg-primary text-white rounded-lg hover:bg-primary/95 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                      title="Copiar Cupom"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {copiedCode ? 'done' : 'content_copy'}
                      </span>
                    </button>
                  </div>
                  {copiedCode && (
                    <p className="text-[11px] text-emerald-500 font-bold mt-1.5 flex items-center gap-1 animate-in fade-in zoom-in duration-150">
                      <span className="material-symbols-outlined text-xs">done_all</span> Cupom copiado com sucesso!
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/60 shrink-0 flex flex-col gap-2.5">
              <a 
                href={`https://${selectedAd.linkText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/95 transition-colors text-center text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined text-lg">open_in_new</span>
                {selectedAd.buttonText}
              </a>
              <button 
                onClick={() => { setSelectedAd(null); setCopiedCode(false); }}
                className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-center text-xs cursor-pointer"
              >
                Voltar ao App
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Edição de Anúncio / Coloque Sua Marca */}
      {editingAd && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setEditingAd(null)}
        >
          <form 
            onSubmit={handleSaveAd}
            className="w-full sm:max-w-lg bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-800/80 shrink-0 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-amber-500">campaign</span>
                  Anuncie Aqui / Editar Espaço
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Personalize este anúncio com a sua marca e links!</p>
              </div>
              <button 
                type="button"
                onClick={() => setEditingAd(null)}
                className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Form Fields - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 font-sans">
              {/* Marca / Título */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Nome da Marca / Título *
                </label>
                <input 
                  type="text" 
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ex: Livraria Fé & Vida, Seu Canal de Teologia"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                />
              </div>

              {/* Tag / Category and Tag Style */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Categoria / Selo *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formTag}
                    onChange={(e) => setFormTag(e.target.value)}
                    placeholder="Ex: Patrocinado, Recomendado, Novidade"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Estilo / Cor do Selo
                  </label>
                  <select
                    value={formTagColorIndex}
                    onChange={(e) => setFormTagColorIndex(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold cursor-pointer"
                  >
                    {TAG_STYLE_OPTIONS.map((opt, idx) => (
                      <option key={idx} value={idx}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Slogan / Descrição Curta */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Slogan / Descrição Curta (Mostrado no Card) *
                </label>
                <textarea 
                  required
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Descrição atrativa curta para chamar atenção no slide."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-medium resize-none"
                />
              </div>

              {/* Descrição Detalhada */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  História / Descrição Completa (Mostrado ao Clicar) *
                </label>
                <textarea 
                  required
                  rows={4}
                  value={formLongDesc}
                  onChange={(e) => setFormLongDesc(e.target.value)}
                  placeholder="Conte mais sobre a sua empresa, produtos ou serviços para inspirar os usuários do app."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-medium resize-none"
                />
              </div>

              {/* Imagem de Capa / Foto do Comercial */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">image</span>
                  Foto do Comercial *
                </label>
                
                {/* Abas de Seleção de Origem da Imagem */}
                <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl gap-1 mb-3">
                  <button
                    type="button"
                    onClick={() => setImageSourceTab('upload')}
                    className={`flex-1 py-1.5 text-center text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      imageSourceTab === 'upload'
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">upload_file</span>
                    Foto do PC
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageSourceTab('preset');
                      if (!formImage) {
                        setFormImage(PRESET_IMAGES[0]?.value || '');
                      }
                    }}
                    className={`flex-1 py-1.5 text-center text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      imageSourceTab === 'preset'
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">auto_awesome</span>
                    Do Sistema
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageSourceTab('custom');
                      if (formCustomImage.startsWith('data:image/')) {
                        setFormCustomImage('');
                      }
                    }}
                    className={`flex-1 py-1.5 text-center text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      imageSourceTab === 'custom'
                        ? 'bg-white dark:bg-slate-800 text-primary shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">link</span>
                    Link da Web
                  </button>
                </div>

                {/* Conteúdo da Aba: Upload */}
                {imageSourceTab === 'upload' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files?.[0];
                        if (file && file.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              setFormCustomImage(event.target.result as string);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary/60 rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-950/20 relative overflow-hidden group min-h-[120px]"
                      onClick={() => {
                        const input = document.getElementById('ad-file-upload-input');
                        input?.click();
                      }}
                    >
                      <input 
                        id="ad-file-upload-input"
                        type="file" 
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              if (event.target?.result) {
                                setFormCustomImage(event.target.result as string);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      
                      {formCustomImage && formCustomImage.startsWith('data:image/') ? (
                        <div className="relative w-full h-28 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
                          <img 
                            src={formCustomImage} 
                            alt="Preview do upload" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <span className="text-white text-xs font-bold flex items-center gap-1 bg-black/60 px-3 py-1.5 rounded-full">
                              <span className="material-symbols-outlined text-sm">upload</span>
                              Substituir Imagem do PC
                            </span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 text-3xl group-hover:text-primary transition-colors">
                            add_photo_alternate
                          </span>
                          <div className="text-center">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Arraste sua imagem aqui ou <span className="text-primary hover:underline">clique para escolher</span>
                            </p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                              Suporta fotos do seu computador (PNG, JPG, JPEG, WEBP)
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Conteúdo da Aba: Sistema (Presets) */}
                {imageSourceTab === 'preset' && (
                  <div className="animate-in fade-in duration-200">
                    <select
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold cursor-pointer mb-2"
                    >
                      {PRESET_IMAGES.map((preset, idx) => (
                        <option key={idx} value={preset.value}>{preset.label}</option>
                      ))}
                    </select>
                    {formImage && (
                      <div className="mt-2 relative w-full h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                        <img 
                          src={formImage} 
                          alt="Preview do sistema" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Conteúdo da Aba: Link de Internet */}
                {imageSourceTab === 'custom' && (
                  <div className="space-y-2 animate-in fade-in duration-200">
                    <input 
                      type="url" 
                      required
                      value={formCustomImage.startsWith('data:image/') ? '' : formCustomImage}
                      onChange={(e) => setFormCustomImage(e.target.value)}
                      placeholder="Cole aqui a URL pública da sua imagem (Ex: https://...)"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                    />
                    {formCustomImage && !formCustomImage.startsWith('data:image/') && (
                      <div className="relative w-full h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mt-2">
                        <img 
                          src={formCustomImage} 
                          alt="Preview do link" 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504052434569-70ad58565b90?q=80&w=400';
                          }}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Botão e Website Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Texto do Botão de Ação *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formButtonText}
                    onChange={(e) => setFormButtonText(e.target.value)}
                    placeholder="Ex: Saber Mais, Acessar Site, Ver Catálogo"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Website / Link de Destino *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formLinkText}
                    onChange={(e) => setFormLinkText(e.target.value)}
                    placeholder="Ex: www.suaempresa.com.br"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
              </div>

              {/* Promo Code / Cupom de Desconto */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Cupom de Desconto Especial (Opcional)
                </label>
                <input 
                  type="text" 
                  value={formPromoCode}
                  onChange={(e) => setFormPromoCode(e.target.value)}
                  placeholder="Ex: SUAMARCA15, PAZ2026"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold font-mono tracking-wider"
                />
              </div>

              {/* Benefícios */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Vantagens / Benefícios (Um por linha)
                </label>
                <textarea 
                  rows={3}
                  value={formBenefits}
                  onChange={(e) => setFormBenefits(e.target.value)}
                  placeholder="Ex: Frete grátis em todo o site&#10;15% de desconto na primeira compra&#10;Suporte personalizado 24h"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-medium resize-none leading-relaxed"
                />
              </div>

              {/* Reset Option inside Form to make it easy */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Deseja realmente restaurar todos os anúncios padrão originais do aplicativo? Suas edições personalizadas serão perdidas.")) {
                      localStorage.removeItem('universal_bible_ads');
                      setAds(DEFAULT_ADS);
                      setEditingAd(null);
                    }
                  }}
                  className="text-xs text-red-500 hover:text-red-600 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                  Restaurar anúncios originais de fábrica
                </button>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/60 shrink-0 flex gap-3">
              <button 
                type="button"
                onClick={() => setEditingAd(null)}
                className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-center text-sm cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="flex-1 py-3 bg-primary text-white font-black rounded-xl hover:bg-primary/95 transition-colors text-center text-sm flex items-center justify-center gap-1.5 shadow-md shadow-primary/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">save</span>
                Salvar Anúncio
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Senha para Acesso ao Painel */}
      {isPasswordModalOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[115] flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsPasswordModalOpen(false)}
        >
          <form 
            onSubmit={handleVerifyPassword}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col p-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-amber-500 text-2xl">lock</span>
              <h3 className="text-lg font-black text-slate-950 dark:text-white">
                Painel de Comerciais
              </h3>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              Área de acesso restrito. Insira a senha de administrador para gerenciar todos os comerciais cadastrados.
            </p>

            <div className="mb-4">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">
                Senha de Acesso *
              </label>
              <input 
                type="password"
                required
                autoFocus
                placeholder="Digite a senha..."
                value={adminPasswordInput}
                onChange={(e) => {
                  setAdminPasswordInput(e.target.value);
                  setPasswordError('');
                }}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm text-slate-900 dark:text-slate-100 font-semibold text-center tracking-widest"
              />
              {passwordError && (
                <p className="text-[11px] text-red-500 font-bold mt-1.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">error</span>
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setIsPasswordModalOpen(false)}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-xs cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="flex-1 py-2.5 bg-primary text-white font-black rounded-xl hover:bg-primary/95 transition-colors text-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">key</span>
                Entrar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Painel Administrativo de Anúncios */}
      {isAdminManagerOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[112] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setIsAdminManagerOpen(false)}
        >
          <div 
            className="w-full sm:max-w-xl bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-800/80 shrink-0 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-amber-500">campaign</span>
                  Gerenciador de Comerciais
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Edite, customize ou oculte informações de cada anúncio</p>
              </div>
              <button 
                onClick={() => setIsAdminManagerOpen(false)}
                className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Scrollable Ads List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 dark:bg-slate-950/20">
              {ads.map((ad, idx) => (
                <div 
                  key={ad.id}
                  className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="size-14 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-900 relative">
                    <img 
                      src={ad.image} 
                      alt={ad.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest ${ad.tagBg} ${ad.tagText}`}>
                        {ad.tag}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">#{idx + 1}</span>
                    </div>
                    <h4 className="font-extrabold text-xs text-slate-950 dark:text-white truncate mt-0.5">
                      {ad.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                      {ad.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingAd(ad);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/20 hover:bg-amber-100 dark:hover:bg-amber-950/40 active:scale-95 transition-all cursor-pointer border border-amber-200/50 dark:border-amber-900/40 shrink-0"
                  >
                    <span className="material-symbols-outlined text-xs">edit</span>
                    Editar
                  </button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/60 shrink-0 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Deseja realmente restaurar todos os anúncios padrão originais do aplicativo? Suas edições personalizadas serão perdidas.")) {
                    localStorage.removeItem('universal_bible_ads');
                    setAds(DEFAULT_ADS);
                    setIsAdminManagerOpen(false);
                  }
                }}
                className="text-xs text-red-500 hover:text-red-600 font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">restart_alt</span>
                Restaurar Padrão
              </button>
              <button 
                onClick={() => setIsAdminManagerOpen(false)}
                className="px-5 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors text-center text-xs cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
