import React, { useState, useEffect } from 'react';
import { Award, Share2, Eye, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('Étudiant');
  const [error, setError] = useState(null);
  
  // Données initialisées à zéro/null
  const [data, setData] = useState({
    totalDiplomas: 0,
    totalShares: 0,
    totalViews: 0,
    latestDiploma: null,
    recentActivity: []
  });

  useEffect(() => {
    // 1. Récupération du nom depuis le localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserName(parsed.nom || parsed.name || 'Étudiant');
    }

    // 2. Appel API réel vers le Backend
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/student/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setData(response.data);
      } catch (err) {
        console.error("Erreur chargement dashboard:", err);
        setError("Impossible de charger les données du profil.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="w-12 h-12 border-4 border-orange-200 rounded-full border-t-orange-500 animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 duration-700 animate-in fade-in slide-in-from-bottom-4">
      
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Bonjour, {userName} 🎓</h2>
          <p className="mt-1 text-slate-500">Gérez vos certifications et vos partages avec les recruteurs.</p>
        </div>
        <div className="flex items-center self-start gap-2 px-4 py-2 text-sm font-semibold border rounded-full bg-emerald-50 text-emerald-700 border-emerald-100 sm:self-auto">
          <ShieldCheck size={18} className="text-emerald-500" /> Profil Vérifié 100%
        </div>
      </div>

      {error && (
        <div className="p-4 text-red-700 border border-red-100 rounded-xl bg-red-50">
          {error}
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { title: "Diplômes Certifiés", value: data.totalDiplomas, icon: Award, color: "text-blue-600", bg: "bg-blue-50" },
          { title: "Partages Effectués", value: data.totalShares, icon: Share2, color: "text-orange-600", bg: "bg-orange-50" },
          { title: "Vues par les Recruteurs", value: data.totalViews, icon: Eye, color: "text-emerald-600", bg: "bg-emerald-50" }
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-5 p-6 transition-transform bg-white border shadow-sm rounded-3xl border-slate-100 hover:-translate-y-1">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
              <h3 className="text-3xl font-black text-[#0F172A]">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* CARTE DIPLÔME PRINCIPALE */}
        <div className="lg:col-span-2">
          <h3 className="flex items-center gap-2 mb-4 text-lg font-bold text-[#0F172A]">
            <Award className="text-orange-500" /> Dernière Certification
          </h3>
          
          {data.latestDiploma ? (
            <div className="relative bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-3xl p-8 text-white shadow-xl shadow-slate-900/10 overflow-hidden group">
              <div className="absolute w-64 h-64 transition-colors rounded-full -top-24 -right-24 bg-orange-500/20 blur-3xl group-hover:bg-orange-500/30"></div>
              
              <div className="relative z-10 flex flex-col justify-between h-full gap-8">
                <div>
                  <p className="mb-1 text-sm font-bold tracking-widest text-orange-400 uppercase">{data.latestDiploma.universite || "Université"}</p>
                  <h2 className="max-w-md text-2xl font-black leading-tight sm:text-3xl">{data.latestDiploma.titre || "Diplôme Certifié"}</h2>
                  <p className="mt-2 text-lg text-slate-300">{data.latestDiploma.filiere}</p>
                </div>

                <div>
                  <p className="mb-1 text-sm text-slate-400">Mention obtenue</p>
                  <p className="text-xl font-bold text-emerald-400">{data.latestDiploma.mention || "N/A"}</p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs text-slate-400">Empreinte Blockchain (Hash)</p>
                  <div className="mt-1 font-mono text-xs break-all text-slate-300">
                    {data.latestDiploma.hash}
                  </div>
                </div>
              </div>
            </div>
          ) : (
             <div className="p-12 text-center bg-white border border-dashed border-slate-300 rounded-3xl text-slate-500">
               <Award size={48} className="mx-auto mb-4 text-slate-300" />
               <p className="text-lg font-medium text-[#0F172A]">Aucun diplôme certifié pour le moment.</p>
               <p className="mt-1 text-sm">Dès que votre université émettra votre diplôme, il apparaîtra ici.</p>
             </div>
          )}
        </div>

        {/* ACTIVITÉ RÉCENTE */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-[#0F172A]">Activité du profil</h3>
          <div className="p-6 bg-white border shadow-sm rounded-3xl border-slate-100">
            <div className="space-y-6">
              {data.recentActivity && data.recentActivity.length > 0 ? (
                data.recentActivity.map((activity, i) => (
                  <div key={i} className="relative flex gap-4">
                    {i !== data.recentActivity.length - 1 && (
                      <div className="absolute w-px h-full -translate-x-1/2 top-10 left-5 bg-slate-100"></div>
                    )}
                    <div className="z-10 flex items-center justify-center w-10 h-10 text-blue-600 bg-blue-100 border-4 border-white rounded-full shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                    <div className="pt-2">
                      <p className="text-sm font-bold text-[#0F172A]">{activity.action}</p>
                      <p className="mt-1 text-xs font-medium text-slate-400">{new Date(activity.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-4 text-sm text-center text-slate-400">Aucune activité récente.</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}