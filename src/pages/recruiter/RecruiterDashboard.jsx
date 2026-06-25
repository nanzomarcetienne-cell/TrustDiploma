import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, FileWarning, ArrowUpRight, CheckCircle2, Inbox, TrendingUp, Search } from 'lucide-react';
import axios from 'axios';

export default function RecruiterDashboard() {
  const [data, setData] = useState({
    verifications: 0,
    valid: 0,
    fake: 0,
    sharedFolders: 0,
    recentShares: []
  });
  const [loading, setLoading] = useState(true);
  const [recruiterName, setRecruiterName] = useState('Recruteur');

  useEffect(() => {
    // 1. Récupération du nom depuis le localStorage
    try {
      const storedUserString = localStorage.getItem('user');
      if (storedUserString) {
        const storedUser = JSON.parse(storedUserString);
        // On essaie 'nom', puis 'name', puis une valeur par défaut
        setRecruiterName(storedUser.nom || storedUser.name || 'Recruteur');
      }
    } catch (e) {
      console.error("Erreur lecture utilisateur:", e);
    }

    // 2. Appel API pour les statistiques
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/recruiter/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setData({
          verifications: response.data.verifications || 0,
          valid: response.data.valid || 0,
          fake: response.data.fake || 0,
          sharedFolders: response.data.sharedFolders || 0,
          recentShares: response.data.recentShares || []
        });
      } catch (error) {
        console.error("Erreur serveur, utilisation des données à zéro.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-orange-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );

  const kpis = [
    { title: "Dossiers Reçus", value: data.sharedFolders, icon: Users, bg: "bg-gradient-to-br from-[#0F172A] to-[#1E293B]", text: "text-white", iconColor: "text-blue-400", shadow: "shadow-xl shadow-slate-900/10" },
    { title: "Vérifications", value: data.verifications, icon: Search, bg: "bg-white", text: "text-[#0F172A]", iconColor: "text-slate-400", shadow: "shadow-sm border border-slate-100" },
    { title: "Profils Valides", value: data.valid, icon: ShieldCheck, bg: "bg-emerald-50", text: "text-emerald-700", iconColor: "text-emerald-500", shadow: "shadow-sm border border-emerald-100" },
    { title: "Fraudes", value: data.fake, icon: FileWarning, bg: "bg-red-50", text: "text-red-700", iconColor: "text-red-500", shadow: "shadow-sm border border-red-100" },
  ];

  const authRate = data.verifications > 0 ? Math.round((data.valid / data.verifications) * 100) : 0;

  return (
    <div className="space-y-8 duration-700 animate-in fade-in slide-in-from-bottom-4">
      
      {/* Header personnalisé ajouté dans le Dashboard pour forcer l'affichage du nom */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Bonjour, {recruiterName} 👋</h2>
          <p className="mt-1 text-slate-500">Voici l'état de votre réseau de talents certifiés aujourd'hui.</p>
        </div>
        <div className="items-center hidden gap-2 px-4 py-2 text-sm font-medium text-orange-600 border border-orange-100 rounded-full md:flex bg-orange-50">
          <TrendingUp size={16} /> Rapport Blockchain actif
        </div>
      </div>

      {/* KPI Cards (Nouveau Design) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <div key={index} className={`p-6 rounded-3xl flex flex-col justify-between h-36 transition-all hover:-translate-y-1 hover:shadow-md ${kpi.bg} ${kpi.shadow}`}>
            <div className="flex items-start justify-between">
              <p className={`text-sm font-medium ${kpi.bg === "bg-white" ? "text-slate-500" : "opacity-80"}`}>
                {kpi.title}
              </p>
              <kpi.icon size={24} className={kpi.iconColor} />
            </div>
            <h3 className={`text-4xl font-bold tracking-tight ${kpi.text}`}>
              {kpi.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Main Widgets */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Liste des dossiers partagés */}
        <div className="relative flex flex-col p-8 overflow-hidden bg-white border shadow-sm lg:col-span-2 rounded-3xl border-slate-100">
          {/* Effet de brillance en haut à gauche */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-50 pointer-events-none bg-orange-50 mix-blend-multiply filter blur-3xl"></div>

          <div className="relative z-10 flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Candidatures entrantes</h2>
            {data.recentShares.length > 0 && (
              <button className="px-4 py-2 bg-slate-50 text-[#0F172A] text-sm font-semibold rounded-full hover:bg-orange-50 hover:text-orange-600 transition-colors">
                Voir tout
              </button>
            )}
          </div>
          
          <div className="relative z-10 flex flex-col flex-1 gap-4">
            {data.recentShares.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-slate-400">
                <div className="flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-slate-50">
                  <Inbox size={32} className="text-slate-300" />
                </div>
                <p className="text-lg font-medium text-[#0F172A]">Boîte de réception vide</p>
                <p className="max-w-xs mt-1 text-sm text-center">Les profils blockchain partagés par les candidats s'afficheront ici.</p>
              </div>
            ) : (
              data.recentShares.map((profile, i) => (
                <div key={i} className="flex items-center justify-between p-4 transition-all bg-white border border-transparent rounded-2xl hover:border-slate-100 hover:bg-slate-50 hover:shadow-sm group">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-orange-600 border rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 border-orange-100/50">
                      {profile.nom ? profile.nom.substring(0, 2).toUpperCase() : '??'}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A]">{profile.nom || "Candidat Anonyme"}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{profile.filiere || "Non précisé"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 rounded-full">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span className="text-xs font-semibold text-emerald-700">Authentifié</span>
                    </div>
                    <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 text-slate-400 rounded-xl group-hover:bg-[#0F172A] group-hover:text-white group-hover:border-[#0F172A] transition-all shadow-sm">
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Jauge Circulaire (Design Tech) */}
        <div className="bg-[#0F172A] rounded-3xl shadow-xl shadow-slate-900/10 p-8 flex flex-col relative overflow-hidden text-white">
          {/* Grille de fond subtile */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:14px_24px] opacity-20"></div>
          
          <h2 className="relative z-10 flex items-center gap-2 mb-8 text-xl font-bold">
            Fiabilité Réseau
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          </h2>
          
          <div className="relative z-10 flex flex-col items-center justify-center flex-1">
            <div className="relative flex items-center justify-center w-48 h-48 mb-8">
              {/* Cercle de fond (Track) */}
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeDasharray="100, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="currentColor" strokeWidth="2.5"
                />
              </svg>
              {/* Cercle de progression (Orange avec glow) */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]" viewBox="0 0 36 36">
                <path
                  className="text-orange-500 transition-all ease-out duration-1500"
                  strokeDasharray={`${authRate}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                />
              </svg>
              {/* Texte central */}
              <div className="text-center bg-[#0F172A] rounded-full p-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                <span className="text-4xl font-black text-white">{authRate}<span className="text-2xl text-slate-400">%</span></span>
              </div>
            </div>
            
            <p className="max-w-xs text-sm leading-relaxed text-center text-slate-400">
              Moyenne calculée via consensus cryptographique sur vos vérifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}