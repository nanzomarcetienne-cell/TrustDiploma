import React, { useState, useEffect } from 'react';
import { Share2, Plus, Building2, Calendar, Mail, X, CheckCircle2, Loader2, FileWarning } from 'lucide-react';
import axios from 'axios';

export default function StudentShares() {
  const [shares, setShares] = useState([]);
  const [diplomasList, setDiplomasList] = useState([]); // Liste réelle des diplômes de l'étudiant
  const [loading, setLoading] = useState(true);
  
  // Modale
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recruteurEmail, setRecruteurEmail] = useState('');
  const [diplomaId, setDiplomaId] = useState(''); 
  const [shareLoading, setShareLoading] = useState(false);
  const [shareMessage, setShareMessage] = useState(null);

  // Charger les partages existants ET la liste des diplômes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };

        // On fait 2 requêtes en parallèle (nécessite d'ajouter ces routes au backend, voir plus bas)
        const [sharesRes, diplomasRes] = await Promise.all([
          axios.get('http://localhost:5000/api/student/shares', { headers }),
          axios.get('http://localhost:5000/api/student/diplomas', { headers })
        ]);

        setShares(sharesRes.data);
        setDiplomasList(diplomasRes.data);
        
        // Sélectionner le premier diplôme par défaut si l'étudiant en a
        if (diplomasRes.data.length > 0) {
          setDiplomaId(diplomasRes.data[0].id);
        }

      } catch (error) {
        console.error("Erreur de chargement des données:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleShare = async (e) => {
    e.preventDefault();
    setShareLoading(true);
    setShareMessage(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/student/share', 
        { diplomaId, recruteurEmail },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setShareMessage({ type: 'success', text: response.data.message });
      
      // Mettre à jour la liste sans recharger la page
      if (response.data.newShare) {
        setShares([response.data.newShare, ...shares]);
      }

      setTimeout(() => {
        setIsModalOpen(false);
        setRecruteurEmail('');
        setShareMessage(null);
      }, 2000);

    } catch (error) {
      setShareMessage({ 
        type: 'error', 
        text: error.response?.data?.message || "Erreur lors du partage." 
      });
    } finally {
      setShareLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 duration-500 animate-in fade-in slide-in-from-bottom-4">
      
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Dossiers Partagés</h2>
          <p className="mt-1 text-slate-500">Gérez les accès à vos certifications validées par la blockchain.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          disabled={diplomasList.length === 0}
          className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg shadow-orange-500/30 transition-all disabled:opacity-50 disabled:hover:translate-y-0 hover:-translate-y-0.5"
        >
          <Plus size={20} /> Nouveau Partage
        </button>
      </div>

      <div className="overflow-hidden bg-white border shadow-sm rounded-3xl border-slate-100">
        {loading ? (
          <div className="flex justify-center p-12"><Loader2 className="text-orange-500 animate-spin" size={32} /></div>
        ) : shares.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <div className="flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-slate-50 text-slate-300">
              <Share2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">Aucun partage actif</h3>
            <p className="max-w-sm mt-2 text-slate-500">Vous n'avez pas encore envoyé votre diplôme à un recruteur.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-xs font-bold tracking-wider uppercase bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4 rounded-tl-3xl">Recruteur</th>
                  <th className="px-6 py-4">Diplôme partagé</th>
                  <th className="px-6 py-4">Date de partage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shares.map((share) => (
                  <tr key={share.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 text-orange-600 rounded-xl bg-orange-50">
                          <Building2 size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-[#0F172A]">{share.recruteurNom}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><Mail size={12}/> {share.recruteurEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-medium text-slate-700">{share.diplomaTitre}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <Calendar size={16} className="text-slate-400" /> {new Date(share.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODALE NOUVEAU PARTAGE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 duration-200 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg overflow-hidden duration-300 bg-white shadow-2xl rounded-3xl animate-in zoom-in-95">
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <Share2 className="text-orange-500" size={20} /> Partager mon diplôme
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-[#0F172A] bg-white p-1 rounded-full shadow-sm">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <form onSubmit={handleShare} className="space-y-5">
                
                {shareMessage && (
                  <div className={`p-4 rounded-xl flex items-start gap-3 text-sm font-medium ${shareMessage.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-red-50 text-red-800 border border-red-100'}`}>
                    {shareMessage.type === 'success' ? <CheckCircle2 className="shrink-0 mt-0.5 text-emerald-500" size={18} /> : <FileWarning className="shrink-0 mt-0.5 text-red-500" size={18} />}
                    {shareMessage.text}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-[#0F172A] mb-2">Diplôme à partager</label>
                  <select 
                    value={diplomaId}
                    onChange={(e) => setDiplomaId(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-[#0F172A] font-medium"
                  >
                    {diplomasList.length === 0 && <option value="">Aucun diplôme disponible</option>}
                    {diplomasList.map(dip => (
                      <option key={dip.id} value={dip.id}>🎓 {dip.filiere || dip.titre}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0F172A] mb-2">Email du Recruteur</label>
                  <div className="relative">
                    <Mail className="absolute -translate-y-1/2 left-4 top-1/2 text-slate-400" size={20} />
                    <input 
                      type="email" 
                      required
                      value={recruteurEmail}
                      onChange={(e) => setRecruteurEmail(e.target.value)}
                      placeholder="rh@entreprise.com"
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 font-bold transition-colors bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50"
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    disabled={shareLoading || !recruteurEmail || !diplomaId}
                    className="flex-1 px-4 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {shareLoading ? <Loader2 className="animate-spin" size={20} /> : 'Envoyer l\'accès'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}