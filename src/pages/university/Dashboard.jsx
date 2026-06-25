import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../../context/AuthContext';

const UniversityDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalDiplomas: 0,
    activeStudents: 0,
    chartData: [],
    recentDiplomas: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/university/dashboard-stats');
        setStats(response.data);
      } catch (error) {
        console.error("Erreur API:", error);
        toast.error("Impossible de se connecter à la base de données.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-5 min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
        <p className="text-sm font-medium tracking-wide text-gray-500 uppercase animate-pulse">Analyse du registre...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 pb-10">
      
      {/* MESSAGE D'ACCUEIL */}
      <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-blue-950 md:text-4xl">
          Bonjour, {user?.name || 'Établissement'} 👋
        </h1>
        <p className="mt-2 text-lg text-gray-500">Voici l'état en temps réel de votre infrastructure académique.</p>
      </div>

      {/* CARTES DE STATISTIQUES */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="p-7 transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-[2rem] hover:-translate-y-1 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center justify-center text-orange-500 shadow-inner w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            {stats.totalDiplomas > 0 && <span className="px-3 py-1 text-xs font-bold text-green-700 border border-green-200 bg-green-50 rounded-xl">+12% vs mois prec.</span>}
          </div>
          <h3 className="mb-2 text-5xl font-black tracking-tight text-gray-900">{stats.totalDiplomas}</h3>
          <p className="text-base font-semibold text-gray-500">Diplômes Ancrés (Blockchain)</p>
        </div>

        <div className="p-7 transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-[2rem] hover:-translate-y-1 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center justify-center text-blue-600 shadow-inner w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
          </div>
          <h3 className="mb-2 text-5xl font-black tracking-tight text-gray-900">{stats.activeStudents}</h3>
          <p className="text-base font-semibold text-gray-500">Profils Étudiants Réclamés</p>
        </div>

        <div className="relative flex flex-col justify-center p-8 overflow-hidden text-white shadow-2xl bg-gradient-to-br from-[#0a1128] to-blue-900 rounded-[2rem] group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="absolute w-48 h-48 transition-colors duration-700 rounded-full -right-12 -bottom-12 bg-orange-500/20 blur-3xl group-hover:bg-orange-500/40"></div>
          <h3 className="relative z-10 mb-3 text-2xl font-bold">Nouvelle Cohorte ?</h3>
          <p className="relative z-10 mb-8 text-sm leading-relaxed text-blue-200">Uploadez vos fichiers PDF. Notre IA extraira toutes les informations automatiquement.</p>
          <button 
            onClick={() => toast.info("Le module de numérisation IA s'ouvrira ici.")}
            className="relative z-10 flex items-center justify-center gap-3 py-3.5 font-bold text-white transition-all shadow-lg px-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 rounded-xl shadow-orange-500/40 active:scale-95 border border-orange-400/50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            Numériser des diplômes
          </button>
        </div>
      </div>

      {/* GRAPHIQUE & TABLEAU */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Graphique */}
        <div className="p-7 bg-white border border-gray-100 shadow-sm lg:col-span-1 rounded-[2rem] animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <h3 className="mb-6 text-lg font-bold text-blue-950">Émission (6 mois)</h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 500}} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} cursor={{ stroke: '#f97316', strokeWidth: 1, strokeDasharray: '5 5' }} />
                <Area type="monotone" dataKey="diplomes" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorUv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tableau GESTION DU VIDE (Empty State) */}
        <div className="flex flex-col overflow-hidden bg-white border border-gray-100 shadow-sm lg:col-span-2 rounded-[2rem] animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-lg font-bold text-blue-950">Registre Blockchain</h3>
            {stats.recentDiplomas.length > 0 && (
              <button className="px-4 py-2 text-sm font-bold text-orange-500 transition-colors border border-orange-100 rounded-lg hover:text-orange-600 bg-orange-50">Tout afficher</button>
            )}
          </div>
          
          <div className="flex-1">
            {stats.recentDiplomas.length === 0 ? (
              /* ETAT VIDE */
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="flex items-center justify-center w-24 h-24 mb-6 text-blue-300 shadow-inner bg-blue-50 rounded-3xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h4 className="mb-2 text-2xl font-bold text-blue-950">Votre registre est vide</h4>
                <p className="max-w-md px-6 mb-8 font-medium text-gray-500">Commencez à construire votre réseau de confiance. Uploadez les documents de votre première promotion.</p>
                <button className="px-8 py-3.5 text-sm font-bold text-white transition-transform rounded-xl bg-blue-950 hover:bg-blue-900 active:scale-95 shadow-xl shadow-blue-900/20">
                  Créer ma première cohorte
                </button>
              </div>
            ) : (
              /* ETAT REMPLI */
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="text-[11px] font-bold tracking-widest text-gray-400 uppercase bg-white">
                    <tr>
                      <th className="px-8 py-5 border-b border-gray-100">Étudiant</th>
                      <th className="px-8 py-5 border-b border-gray-100">Matricule</th>
                      <th className="px-8 py-5 border-b border-gray-100">Filière</th>
                      <th className="px-8 py-5 text-right border-b border-gray-100">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {stats.recentDiplomas.map((diploma) => (
                      <tr key={diploma.id} className="transition-colors group hover:bg-blue-50/50">
                        <td className="px-8 py-5 font-bold border-b text-blue-950 border-gray-50 group-last:border-0">{diploma.etudiantNom}</td>
                        <td className="px-8 py-5 font-mono text-xs text-gray-500 border-b border-gray-50 group-last:border-0">{diploma.numeroEnregistrement}</td>
                        <td className="px-8 py-5 font-medium text-gray-600 border-b border-gray-50 group-last:border-0">{diploma.filiere}</td>
                        <td className="px-8 py-5 text-right border-b border-gray-50 group-last:border-0">
                          <span className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold tracking-widest text-blue-700 uppercase bg-blue-50 border border-blue-100 rounded-xl">
                            <div className={`w-1.5 h-1.5 rounded-full ${diploma.statut === 'valide' ? 'bg-blue-600 animate-pulse' : 'bg-orange-500'}`}></div>
                            {diploma.statut}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) opacity-0 forwards; }
        .opacity-0 { opacity: 0; }
      `}</style>
    </div>
  );
};

export default UniversityDashboard;