import { BrowserRouter as Router, Routes, Route, Link, useLocation, Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import UniversityDashboard from './pages/university/Dashboard';
import UniversityLayout from './components/layout/UniversityLayout';
import IssueDiploma from './pages/university/IssueDiploma';
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import RecruiterLayout from './components/layout/RecruiterLayout';
import VerifyDiploma from './pages/recruiter/VerifyDiploma';
// 1. Ajoute ces imports en haut de ton fichier App.jsx
import StudentLayout from './components/layout/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentShares from './pages/student/StudentShares';
import RecruiterSharedFolders from './pages/recruiter/RecruiterSharedFolders';
// --- 1. LE LAYOUT DU SITE PUBLIC (Avec Navbar et Footer) ---
const PublicLayout = () => {
  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden font-sans text-gray-800 bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        <Outlet /> {/* C'est ici que s'afficheront Home, About, etc. */}
      </main>
      <Footer />
    </div>
  );
};

// --- 2. LE ROUTEUR PRINCIPAL ---
function App() {
  return (
    <Router>
      <Routes>
        
        {/* PAGES D'AUTHENTIFICATION (Indépendantes avec leur AuthLayout) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ESPACE UNIVERSITÉ (Avec sa propre Sidebar Rétractable) */}
        <Route element={<UniversityLayout />}>
          <Route path="/university/dashboard" element={<UniversityDashboard />} />
          <Route path="/university/issue" element={<IssueDiploma />} />
        </Route>

        // 2. Ajoute ce bloc de routes dans ta configuration de routing
        <Route path="/student" element={<StudentLayout />}>
          {/* Redirection par défaut vers le dashboard */}
          <Route index element={<StudentDashboard />} /> 
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="shares" element={<StudentShares />} />
          {/* Tu pourras ajouter ces routes plus tard : */}
          {/* <Route path="diplomas" element={<StudentDiplomas />} /> */}
          {/* <Route path="settings" element={<StudentSettings />} /> */}
        </Route>

        // Dans tes routes React
        <Route path="/recruiter" element={<RecruiterLayout />}>
          <Route path="dashboard" element={<RecruiterDashboard />} />
          <Route path="shared-folders" element={<RecruiterSharedFolders />} />
          <Route path="verify" element={<VerifyDiploma />} />
        </Route>

        {/* PAGES PUBLIQUES (Englobées par le PublicLayout) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/about" element={<Placeholder title="Notre Mission" subtitle="L'avenir de la confiance académique" />} />
          <Route path="/universities" element={<Placeholder title="Partenaires Universitaires" subtitle="Institutions certifiées sur la blockchain" />} />
        </Route>

      </Routes>
    </Router>
  );
}

// --- 3. TOUT LE RESTE DU CODE (Composants Publics) ---

// Navigation améliorée avec menu mobile fluide
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${scrolled ? 'bg-blue-950/95 backdrop-blur-lg shadow-xl border-b border-white/10' : 'bg-gradient-to-b from-blue-950/90 to-transparent'}`}>
      <div className="container flex items-center justify-between px-6 py-5 mx-auto">
        <Link to="/" className="flex items-center space-x-3 group">
          <img src="/logo.jpg" alt="TrustDiploma" className="object-contain w-auto h-10 transition-all duration-300 md:h-12 group-hover:scale-110 group-hover:rotate-3" onError={(e) => { e.target.style.display = 'none'; }} />
          <span className="text-2xl font-bold tracking-tighter text-white drop-shadow-sm">Trust<span className="text-orange-500">Diploma</span></span>
        </Link>

        <div className="items-center hidden space-x-10 text-sm font-medium tracking-wide lg:flex text-white/90">
          <NavLink to="/" currentPath={location.pathname}>Accueil</NavLink>
          <NavLink to="/about" currentPath={location.pathname}>À propos</NavLink>
          <NavLink to="/universities" currentPath={location.pathname}>Universités</NavLink>
          <NavLink to="/verify" currentPath={location.pathname}>Vérification</NavLink>
        </div>

        <div className="items-center hidden space-x-6 md:flex">
          <Link to="/login" className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white transition-all hover:text-orange-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
            Connexion
          </Link>
          <Link to="/register" className="px-8 py-3 text-sm font-semibold text-white transition-all duration-300 shadow-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 rounded-2xl shadow-orange-500/40 active:scale-95">
            S'inscrire
          </Link>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white lg:hidden focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6h12v12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col px-6 py-8 space-y-6 text-lg text-white bg-blue-950/95 backdrop-blur-md">
          <NavLink to="/" currentPath={location.pathname} mobile onClick={() => setIsMenuOpen(false)}>Accueil</NavLink>
          <NavLink to="/about" currentPath={location.pathname} mobile onClick={() => setIsMenuOpen(false)}>À propos</NavLink>
          <NavLink to="/universities" currentPath={location.pathname} mobile onClick={() => setIsMenuOpen(false)}>Universités</NavLink>
          <NavLink to="/verify" currentPath={location.pathname} mobile onClick={() => setIsMenuOpen(false)}>Vérification</NavLink>
          <div className="flex flex-col gap-4 pt-6 border-t border-white/20">
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="py-3 text-center border border-white/30 rounded-2xl">Se connecter</Link>
            <Link to="/register" onClick={() => setIsMenuOpen(false)} className="py-3 font-semibold text-center bg-orange-500 rounded-2xl">Créer un compte</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children, currentPath, mobile, onClick }) => (
  <Link to={to} onClick={onClick} className={`transition-all hover:text-orange-400 ${currentPath === to ? 'text-orange-400 font-semibold' : ''} ${mobile ? 'block py-1' : ''}`}>{children}</Link>
);

const Home = () => {
  return (
    <div className="flex flex-col">
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden text-center">
        <div className="absolute inset-0 bg-[url('/bg-hero1.jpeg')] bg-cover bg-center bg-no-repeat"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-950/70 to-blue-950/90"></div>
        <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(249,115,22,0.6) 0%, transparent 50%)' }}></div>

        <div className="relative z-10 w-full max-w-6xl px-6 mx-auto">
          <div className="inline-flex items-center gap-3 px-6 py-2 mb-8 text-sm font-medium tracking-widest text-orange-400 border rounded-full border-orange-400/30 backdrop-blur-sm">
            <span className="relative flex w-3 h-3"><span className="absolute inline-flex w-full h-full bg-orange-400 rounded-full animate-ping"></span><span className="relative inline-flex w-3 h-3 bg-orange-400 rounded-full"></span></span>
            BLOCKCHAIN + IA
          </div>

          <h1 className="mb-8 text-5xl font-bold leading-none tracking-tighter text-white md:text-7xl lg:text-[5.2rem]">
            Diplômes<br /> <span className="text-transparent bg-gradient-to-r from-white via-orange-300 to-white bg-clip-text">Incorruptibles</span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl leading-relaxed text-gray-200 mb-14">
            Le premier registre académique décentralisé d'Afrique. Vérification instantanée, traçabilité totale, confiance absolue.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link to="/verify" className="flex items-center justify-center gap-4 px-10 py-5 text-lg font-semibold text-white transition-all duration-300 shadow-2xl group bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl shadow-orange-600/50 hover:shadow-3xl hover:-translate-y-1">
              Vérifier un Diplôme
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7-7 7M5 12h14" /></svg>
            </Link>
            <Link to="/about" className="px-10 py-5 text-lg font-medium text-white transition-all border-2 border-white/70 hover:bg-white hover:text-blue-950 rounded-3xl">
              Découvrir la technologie
            </Link>
          </div>

          <div className="flex justify-center gap-8 mt-20 text-sm text-white/70">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>12 Universités connectées</div>
            <div>●</div>
            <div>+45 000 Diplômes sécurisés</div>
          </div>
        </div>

        <div className="absolute flex-col items-center hidden bottom-12 left-1/2 md:flex text-white/60">
          <div className="mb-3 text-xs tracking-widest">SCROLL</div>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
        </div>
      </section>

      <section className="bg-white py-28">
        <div className="container max-w-4xl px-6 mx-auto text-center">
          <div className="inline-block px-5 py-1.5 mb-6 text-xs font-mono tracking-[3px] text-orange-500 border border-orange-200 rounded-full">DEPUIS 2025 • CAMEROUN</div>
          <h2 className="mb-8 text-5xl font-bold tracking-tighter text-blue-950">La confiance n'est plus une option</h2>
          <p className="max-w-2xl mx-auto text-xl leading-relaxed text-gray-600">Dans un écosystème où la fraude documentaire coûte des milliards chaque année, TrustDiploma combine <span className="font-semibold text-orange-600">OCR avancé</span> et <span className="font-semibold text-orange-600"> Smart Contracts Ethereum</span> pour créer le standard ultime de certification.</p>
        </div>
      </section>

      <section className="py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
            <div><h2 className="text-5xl font-bold tracking-tight text-blue-950">L'écosystème complet</h2><p className="mt-3 text-xl text-gray-600">Quatre piliers. Une seule plateforme.</p></div>
            <Link to="/about" className="inline-flex items-center gap-2 mt-6 font-medium text-orange-600 md:mt-0 hover:text-orange-700 group">Tout explorer <span className="transition-transform group-hover:translate-x-1">→</span></Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { img: "/feature-1.jpg", title: "Extraction IA", desc: "OCR intelligent qui lit, comprend et structure n'importe quel document académique en moins de 3 secondes." },
              { img: "/feature-2.jpg", title: "Ancrage Blockchain", desc: "Chaque diplôme devient un NFT immuable. Impossible à falsifier, vérifiable partout dans le monde." },
              { img: "/feature-3.jpg", title: "Espace Établissement", desc: "Tableau de bord complet pour émettre, révoquer et suivre tous vos diplômes en temps réel." },
              { img: "/feature-4.jpg", title: "Vérification Recruteurs", desc: "API simple et tableau de bord intuitif pour valider des centaines de candidatures instantanément." }
            ].map((card, index) => (
              <div key={index} className="relative overflow-hidden transition-all duration-500 bg-white border border-transparent shadow-xl group rounded-3xl hover:shadow-2xl hover:-translate-y-3 hover:border-orange-100">
                <div className="relative overflow-hidden h-72">
                  <img src={card.img} alt={card.title} className="absolute inset-0 object-cover w-full h-full transition-all duration-700 group-hover:scale-110" onError={(e) => { e.target.style.display = 'none'; }}/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="inline-flex items-center justify-center mb-6 text-orange-600 shadow-lg w-14 h-14 bg-white/90 backdrop-blur rounded-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                  </div>
                </div>
                <div className="p-8"><h3 className="mb-4 text-2xl font-bold text-blue-950">{card.title}</h3><p className="leading-relaxed text-gray-600">{card.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Verify = () => (
  <div className="flex items-center justify-center min-h-screen pt-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
    <div className="w-full max-w-2xl px-6 mx-auto">
      <div className="p-12 bg-white border border-orange-100 shadow-2xl rounded-3xl">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 text-orange-600 bg-orange-100 rounded-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2 2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 012-2 2 2 0 01-2-2 2 2 0 012-2zM15 19l-3-3m0 0l-3 3" /></svg>
          </div>
          <h2 className="mb-3 text-4xl font-bold text-blue-950">Vérification Instantanée</h2>
          <p className="text-gray-600">Déposez votre document. Laissez l'IA et la blockchain faire le reste.</p>
        </div>
        <div className="p-20 text-center transition-colors border-2 border-gray-300 border-dashed cursor-pointer hover:border-orange-400 rounded-3xl hover:bg-orange-50 group">
          <div className="w-20 h-20 mx-auto mb-6 text-gray-400 transition-colors group-hover:text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 16a4 4 0 01-.88-7.903 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg>
          </div>
          <p className="font-medium text-gray-700">Glissez ou cliquez pour uploader</p>
          <p className="mt-2 text-sm text-gray-500">PDF, JPG, PNG — max 15 Mo</p>
        </div>
        <div className="mt-8 text-xs text-center text-gray-500">🔒 Vos données sont chiffrées et traitées localement</div>
      </div>
    </div>
  </div>
);

const Placeholder = ({ title, subtitle }) => (
  <div className="flex items-center justify-center min-h-screen pt-24 bg-gray-50">
    <div className="max-w-lg px-6 text-center">
      <h1 className="mb-4 text-6xl font-bold tracking-tighter text-blue-950">{title}</h1>
      {subtitle && <p className="text-xl text-gray-600">{subtitle}</p>}
      <div className="mt-16 text-sm text-gray-400">Cette page sera développée prochainement avec une expérience immersive.</div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="relative bg-[#050b14] pt-24 pb-12 overflow-hidden border-t border-white/5">
    <div className="absolute top-0 w-3/4 h-px -translate-x-1/2 left-1/2 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent"></div>
    <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none"></div>
    <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

    <div className="container relative z-10 grid grid-cols-1 gap-12 px-6 mx-auto lg:grid-cols-4">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-4 mb-8 group">
          <img src="/logo.jpg" alt="TrustDiploma Logo" className="h-12 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" onError={(e) => { e.target.style.display = 'none'; }} />
          <span className="text-3xl font-bold tracking-tighter text-white">Trust<span className="text-orange-500">Diploma</span></span>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-gray-400">Révolutionner la vérification des qualifications académiques en Afrique grâce à l'alliance de la technologie Blockchain et de l'Intelligence Artificielle.</p>
      </div>

      <div>
        <h4 className="mb-8 text-sm font-bold tracking-widest text-white uppercase">Navigation</h4>
        <ul className="space-y-4 text-gray-400">
          <li><Link to="/verify" className="inline-flex items-center gap-3 transition-colors hover:text-orange-400 group"><span className="w-1.5 h-1.5 rounded-full bg-orange-500/0 group-hover:bg-orange-500 transition-colors"></span>Vérifier un diplôme</Link></li>
          <li><Link to="/universities" className="inline-flex items-center gap-3 transition-colors hover:text-orange-400 group"><span className="w-1.5 h-1.5 rounded-full bg-orange-500/0 group-hover:bg-orange-500 transition-colors"></span>Espace Universités</Link></li>
          <li><Link to="/about" className="inline-flex items-center gap-3 transition-colors hover:text-orange-400 group"><span className="w-1.5 h-1.5 rounded-full bg-orange-500/0 group-hover:bg-orange-500 transition-colors"></span>La technologie</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="mb-8 text-sm font-bold tracking-widest text-white uppercase">Contact & Support</h4>
        <div className="space-y-5 text-gray-400">
          <div className="flex items-start gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mt-0.5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <span>Yaoundé, Cameroun</span>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <div className="inline-block px-3 py-1 mb-5 text-[10px] font-bold tracking-widest text-orange-400 border border-orange-500/30 rounded-full bg-orange-500/10">DÉVELOPPEUR & ARCHITECTE</div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 transition-colors hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <span className="font-medium text-gray-200">Marc Etienne</span>
              </div>
              <a href="mailto:nanzomarcetienne@gmail.com" className="flex items-center gap-4 transition-colors hover:text-orange-400 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500 transition-colors group-hover:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <span className="text-sm">nanzomarcetienne@gmail.com</span>
              </a>
              <a href="tel:+237681517696" className="flex items-center gap-4 transition-colors hover:text-orange-400 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500 transition-colors group-hover:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span className="text-sm tracking-widest">+237 6 81 51 76 96</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="pt-8 mt-16 text-xs font-medium tracking-widest text-center text-gray-600 uppercase border-t border-white/5">
      © {new Date().getFullYear()} TRUSTDIPLOMA • Tous droits réservés • Propulsé par la Blockchain
    </div>
  </footer>
);

export default App;