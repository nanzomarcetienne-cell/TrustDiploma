import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const UniversityLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info("Déconnexion réussie.");
    navigate('/login');
  };

  const navItems = [
    { 
      path: '/university/dashboard', 
      name: "Vue d'ensemble", 
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      )
    },
    { 
      path: '/university/issue', // <-- CORRECTION : Le vrai chemin configuré dans App.jsx
      name: "Émettre un diplôme", 
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12" />
      )
      // <-- CORRECTION : 'soon: true' supprimé pour activer le lien direct <Link>
    },
    { 
      path: '#', 
      name: "Mes Cohortes", 
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      ),
      soon: true // Reste désactivé pour l'instant
    }
  ];

  return (
    <div className="flex h-screen overflow-hidden font-sans bg-gray-50">
      
      {/* SIDEBAR MODERNE & PREMIUM */}
      <aside 
        className={`${isSidebarOpen ? 'w-[280px]' : 'w-20'} transition-all duration-300 ease-in-out bg-[#0a1128] text-white flex flex-col shadow-2xl z-30 relative shrink-0 border-r border-white/5`}
      >
        {/* Toggle Button amélioré */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute z-50 flex items-center justify-center w-8 h-8 text-white transition-all duration-300 rounded-full shadow-xl bg-gradient-to-br from-orange-500 to-amber-500 -right-4 top-9 hover:scale-110 ring-4 ring-gray-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-500 ${!isSidebarOpen && 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Logo mieux intégré */}
        <div className={`px-5 flex items-center h-24 border-b border-white/5 ${isSidebarOpen ? 'justify-start' : 'justify-center'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Conteneur blanc protecteur pour le logo */}
            <div className="flex items-center justify-center flex-shrink-0 p-1.5 bg-white shadow-md w-11 h-11 rounded-xl">
              <img 
                src="/logo.jpg" 
                alt="TrustDiploma Logo" 
                className="object-contain w-full h-full rounded-lg"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <span className={`text-xl font-bold tracking-tight whitespace-nowrap transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              Trust<span className="text-orange-400">Diploma</span>
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item, index) => (
            item.soon ? (
              <button
                key={index}
                onClick={() => toast.info("Cette fonctionnalité est en cours de développement.")}
                className={`w-full flex items-center gap-3.5 px-3 py-3 rounded-xl transition-all duration-300 group text-slate-400 hover:bg-white/5 hover:text-white`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 w-5 h-5 transition-colors text-slate-400 group-hover:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {item.icon}
                </svg>
                <span className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                  {item.name}
                </span>
                <span className={`ml-auto text-[9px] font-bold px-2 py-0.5 bg-white/10 rounded-full text-slate-300 tracking-wider ${isSidebarOpen ? 'opacity-100' : 'hidden'}`}>SOON</span>
              </button>
            ) : (
              <Link 
                key={index} 
                to={item.path}
                className={`flex items-center gap-3.5 px-3 py-3 rounded-xl transition-all duration-300 group whitespace-nowrap ${location.pathname === item.path 
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${location.pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-orange-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {item.icon}
                </svg>
                <span className={`font-medium text-sm transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                  {item.name}
                </span>
              </Link>
            )
          ))}
        </nav>

        {/* User & Logout */}
        <div className="p-4 mt-auto border-t border-white/5">
          {/* Bloc Utilisateur */}
          <div className={`flex items-center gap-3 p-2 mb-2 rounded-xl bg-white/5 transition-all ${isSidebarOpen ? 'justify-start' : 'justify-center'}`}>
            <div className="flex items-center justify-center flex-shrink-0 text-lg font-bold text-white rounded-lg shadow-inner w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 ring-1 ring-white/10">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className={`flex-1 min-w-0 transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Institution'}</p>
              <p className="text-[11px] text-slate-400 tracking-wide uppercase mt-0.5">Administrateur</p>
            </div>
          </div>

          <button 
            onClick={handleLogout} 
            className={`flex items-center gap-3.5 px-3 py-3 w-full text-slate-400 transition-all hover:bg-red-500/10 hover:text-red-400 rounded-xl group ${isSidebarOpen ? 'justify-start' : 'justify-center'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 w-5 h-5 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
            <span className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
              Déconnexion
            </span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex flex-col flex-1 h-screen overflow-hidden bg-gray-50/50">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-8 py-5 border-b border-gray-200 shadow-sm bg-white/80 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-blue-950">Espace Institutionnel</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="items-center hidden gap-2 px-4 py-1.5 text-xs font-bold sm:flex bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 uppercase tracking-wider">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Réseau Actif
            </div>

            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="hidden text-right md:block">
                <p className="text-sm font-bold text-gray-900">{user?.name || 'Université'}</p>
                <p className="text-xs font-medium text-gray-500">Institution vérifiée</p>
              </div>
              <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-lg font-bold text-white shadow-sm md:w-10 md:h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl ring-2 ring-white">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="relative flex-1 p-6 overflow-y-auto lg:p-8 xl:p-10 custom-scrollbar">
          <Outlet />
        </div>
      </main>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #94a3b8; }
      `}</style>
    </div>
  );
};

export default UniversityLayout;