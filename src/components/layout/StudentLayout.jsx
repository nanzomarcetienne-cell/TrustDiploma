import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Share2, LayoutDashboard, Settings, LogOut, Bell, Menu, ChevronLeft, X, Wallet } from 'lucide-react';

export default function StudentLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [user, setUser] = useState({ nom: 'Étudiant', filiere: '' });

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user'); 
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUser({
          ...parsed,
          nom: parsed.nom || parsed.name || 'Étudiant',
          filiere: parsed.filiere || 'Génie Logiciel'
        });
      }
    } catch (e) {
      console.error("Erreur lecture utilisateur:", e);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'Mes Diplômes', path: '/student/diplomas', icon: GraduationCap },
    { name: 'Partages', path: '/student/shares', icon: Share2 },
    { name: 'Paramètres', path: '/student/settings', icon: Settings },
  ];

  const userInitials = user.nom ? user.nom.substring(0, 2).toUpperCase() : 'ET';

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
        <button 
          onClick={() => setIsDesktopSidebarOpen(!isDesktopSidebarOpen)}
          className="hidden md:flex absolute -right-3 top-10 bg-orange-500 text-white rounded-full p-1.5 shadow-lg shadow-orange-500/40 hover:bg-orange-600 transition-colors z-10"
        >
          {isDesktopSidebarOpen ? <ChevronLeft size={16} /> : <Menu size={16} />}
        </button>

        <button 
          onClick={() => setIsMobileSidebarOpen(false)}
          className="absolute p-2 transition-colors md:hidden top-6 right-4 text-slate-400 hover:text-white"
        >
          <X size={24} />
        </button>

        {/* LOGO */}
        <div className={`p-6 flex items-center ${(isDesktopSidebarOpen || isMobileSidebarOpen) ? 'justify-start' : 'md:justify-center'} gap-3 mt-2`}>
          <img 
            src="/logo.jpg" 
            alt="TrustDiploma" 
            className="object-contain w-10 h-10 p-1 bg-white border rounded-lg shadow-md border-slate-700 shrink-0"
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

        {/* NAVIGATION */}
        <nav className="flex-1 px-3 mt-4 space-y-2 overflow-y-auto custom-scrollbar">
          {(isDesktopSidebarOpen || isMobileSidebarOpen) && (
            <p className="hidden px-3 mb-4 text-xs font-semibold tracking-wider uppercase text-slate-500 md:block lg:block">
              Mon Espace
            </p>
          )}
          
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const showText = isMobileSidebarOpen || isDesktopSidebarOpen;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileSidebarOpen(false)}
                className={`flex items-center gap-4 px-3 py-3 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'hover:bg-[#1E293B] hover:text-white'
                } ${!showText ? 'md:justify-center' : ''}`}
                title={!showText ? item.name : ""}
              >
                <item.icon size={22} className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {showText && <span className="font-medium whitespace-nowrap">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* FOOTER LOGOUT */}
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

      {/* MAIN CONTENT */}
      <main className="flex flex-col flex-1 w-full h-full overflow-hidden">
        <header className="h-20 sm:h-24 px-4 sm:px-8 flex items-center justify-between shrink-0 bg-[#F8F9FA] z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)} 
              className="p-2 bg-white border shadow-sm rounded-xl border-slate-200 text-slate-600 md:hidden"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] leading-tight flex items-center gap-2">
                <Wallet className="hidden text-orange-500 sm:block" size={24} />
                Student Wallet
              </h1>
              <p className="hidden text-xs sm:text-sm text-slate-500 sm:block">Gérez et partagez vos certifications.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <button className="relative p-2.5 bg-white rounded-full shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <Bell size={20} className="text-[#0F172A]" />
            </button>
            
            <div className="flex items-center gap-2 sm:gap-3 bg-white py-1.5 px-1.5 pr-4 rounded-full shadow-sm border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-blue-600 bg-blue-100 rounded-full shrink-0">
                {userInitials}
              </div>
              <div className="flex-col hidden sm:flex">
                <span className="text-sm font-bold text-[#0F172A] leading-none mb-1">{user.nom}</span>
                <span className="text-xs text-slate-500 leading-none truncate max-w-[100px]">{user.filiere}</span>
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