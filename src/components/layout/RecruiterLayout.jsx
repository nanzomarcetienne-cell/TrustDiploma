import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, FolderSync, Settings, LogOut, Search, Bell, Menu, ChevronLeft, X } from 'lucide-react';

export default function RecruiterLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [user, setUser] = useState({ nom: 'Recruteur', entreprise: '' });

  useEffect(() => {
    const storedUser = localStorage.getItem('user'); 
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Erreur de lecture des données utilisateur");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleLinkClick = () => {
    setIsMobileSidebarOpen(false);
  };

  const navItems = [
    { name: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutDashboard },
    { name: 'Vérifications', path: '/recruiter/verify', icon: ShieldCheck },
    { name: 'Dossiers Partagés', path: '/recruiter/shared-folders', icon: FolderSync },
    { name: 'Paramètres', path: '/recruiter/settings', icon: Settings },
  ];

  const userInitials = user.nom ? user.nom.substring(0, 2).toUpperCase() : 'RH';

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans overflow-hidden relative">
      
      {/* OVERLAY MOBILE */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 transition-opacity bg-black/50 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside 
        className={`
          fixed md:relative top-0 left-0 h-full z-50
          bg-[#0F172A] text-slate-400 flex flex-col shadow-2xl transition-all duration-300 ease-in-out
          ${isMobileSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
          md:my-4 md:ml-4 md:rounded-3xl
          ${isDesktopSidebarOpen ? 'md:w-64' : 'md:w-20'}
        `}
      >
        {/* Bouton Toggle Desktop */}
        <button 
          onClick={() => setIsDesktopSidebarOpen(!isDesktopSidebarOpen)}
          className="hidden md:flex absolute -right-3 top-10 bg-orange-500 text-white rounded-full p-1.5 shadow-lg shadow-orange-500/40 hover:bg-orange-600 transition-colors z-10"
        >
          {isDesktopSidebarOpen ? <ChevronLeft size={16} /> : <Menu size={16} />}
        </button>

        {/* Bouton Fermer Mobile */}
        <button 
          onClick={() => setIsMobileSidebarOpen(false)}
          className="absolute p-2 transition-colors md:hidden top-6 right-4 text-slate-400 hover:text-white"
        >
          <X size={24} />
        </button>

        {/* LOGO SECTION CORRIGÉE */}
        <div className={`p-6 flex items-center ${(isDesktopSidebarOpen || isMobileSidebarOpen) ? 'justify-start' : 'md:justify-center'} gap-3 mt-2`}>
          <img 
            src="/logo.jpg" 
            alt="TrustDiploma" 
            // CORRECTION ICI : object-contain, p-1 (padding) et rounded-lg au lieu de xl
            className="object-contain w-10 h-10 p-1 bg-white border rounded-lg shadow-md border-slate-700 shrink-0"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "https://ui-avatars.com/api/?name=TD&background=F97316&color=fff";
            }}
          />
          {(isDesktopSidebarOpen || isMobileSidebarOpen) && (
            <span className="hidden text-xl font-bold tracking-wide text-white whitespace-nowrap md:block lg:block">
              TrustDiploma
            </span>
          )}
          {isMobileSidebarOpen && (
            <span className="text-xl font-bold tracking-wide text-white whitespace-nowrap md:hidden">
              TrustDiploma
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 mt-4 space-y-2 overflow-x-hidden overflow-y-auto custom-scrollbar">
          {(isDesktopSidebarOpen || isMobileSidebarOpen) && (
            <p className="hidden px-3 mb-4 text-xs font-semibold tracking-wider uppercase text-slate-500 md:block lg:block">
              Menu Principal
            </p>
          )}
          {isMobileSidebarOpen && (
            <p className="px-3 mb-4 text-xs font-semibold tracking-wider uppercase text-slate-500 md:hidden">
              Menu Principal
            </p>
          )}
          
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const Icon = item.icon;
            const showText = isMobileSidebarOpen || isDesktopSidebarOpen;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={handleLinkClick}
                className={`flex items-center gap-4 px-3 py-3 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'hover:bg-[#1E293B] hover:text-white'
                } ${!showText ? 'md:justify-center' : ''}`}
                title={!showText ? item.name : ""} 
              >
                <Icon size={22} className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {showText && <span className="font-medium whitespace-nowrap">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 mt-auto mb-4">
          <button 
            onClick={handleLogout}
            className={`flex items-center gap-4 px-3 py-3 w-full rounded-2xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 ${!(isMobileSidebarOpen || isDesktopSidebarOpen) ? 'md:justify-center' : ''}`}
            title={!(isMobileSidebarOpen || isDesktopSidebarOpen) ? "Déconnexion" : ""}
          >
            <LogOut size={22} className="shrink-0" />
            {(isMobileSidebarOpen || isDesktopSidebarOpen) && <span className="font-medium whitespace-nowrap">Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex flex-col flex-1 w-full h-full overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-20 sm:h-24 px-4 sm:px-8 flex items-center justify-between shrink-0 bg-[#F8F9FA] z-30">
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)} 
              className="p-2 bg-white border shadow-sm rounded-xl border-slate-200 hover:bg-slate-50 text-slate-600 md:hidden"
            >
              <Menu size={24} />
            </button>
            
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight">Espace Entreprise</h1>
              <p className="hidden text-xs sm:text-sm text-slate-500 sm:block">Consultez et vérifiez les talents certifiés.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="relative hidden lg:block">
              <Search className="absolute -translate-y-1/2 left-3 top-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher un candidat..." 
                className="w-64 py-2 pl-10 pr-4 text-sm transition-shadow bg-white border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-200"
              />
            </div>
            
            <button className="relative p-2 sm:p-2.5 bg-white rounded-full shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <Bell size={20} className="text-[#0F172A]" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-2 sm:gap-3 bg-white py-1 px-1 sm:py-1.5 sm:px-1.5 sm:pr-4 rounded-full shadow-sm border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-orange-600 bg-orange-100 rounded-full shrink-0">
                {userInitials}
              </div>
              <div className="flex-col hidden pr-2 sm:flex">
                <span className="text-sm font-bold text-[#0F172A] leading-none mb-1">{user.nom}</span>
                {user.entreprise && <span className="text-xs leading-none text-slate-500">{user.entreprise}</span>}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 pt-0 overflow-auto sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}