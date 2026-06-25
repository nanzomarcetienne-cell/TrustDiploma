import React, { useState, useEffect } from 'react';
import { Search, FolderOpen, Calendar, UserCheck, ShieldCheck, ArrowRight, Loader2, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function RecruiterSharedFolders() {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFolders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/recruiter/shared-folders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFolders(response.data);
      } catch (error) {
        console.error("Erreur chargement dossiers partagés:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFolders();
  }, []);

  // Filtrage local pour la barre de recherche
  const filteredFolders = folders.filter(folder => {
    const nom = folder.diplomaDetails?.etudiantNom?.toLowerCase() || '';
    const filiere = folder.diplomaDetails?.filiere?.toLowerCase() || '';
    const search = searchTerm.toLowerCase();
    return nom.includes(search) || filiere.includes(search);
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 duration-500 animate-in fade-in slide-in-from-bottom-4">
      
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Dossiers Candidats</h2>
          <p className="mt-1 text-slate-500">Consultez les diplômes certifiés partagés par les postulants.</p>
        </div>
        
        {/* BARRE DE RECHERCHE */}
        <div className="relative w-full max-w-sm">
          <Search className="absolute -translate-y-1/2 left-4 top-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Rechercher un talent ou une filière..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-3 pl-12 pr-4 font-medium transition-all bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-[#0F172A]"
          />
        </div>
      </div>

      {/* CONTENU */}
      <div className="overflow-hidden bg-white border shadow-sm rounded-3xl border-slate-100">
        {loading ? (
          <div className="flex justify-center p-16"><Loader2 className="text-orange-500 animate-spin" size={36} /></div>
        ) : folders.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 text-center">
            <div className="flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-slate-50 text-slate-300">
              <FolderOpen size={40} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A]">Votre boîte de réception est vide</h3>
            <p className="max-w-md mt-2 text-slate-500">Les étudiants n'ont pas encore partagé leurs diplômes certifiés avec votre entreprise.</p>
          </div>
        ) : filteredFolders.length === 0 ? (
          <div className="p-16 text-center text-slate-500">
            Aucun candidat ne correspond à votre recherche "{searchTerm}".
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-xs font-bold tracking-wider uppercase bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-5 rounded-tl-3xl">Candidat</th>
                  <th className="px-6 py-5">Certification Soumise</th>
                  <th className="px-6 py-5">Reçu le</th>
                  <th className="px-6 py-5 text-right rounded-tr-3xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredFolders.map((folder) => {
                  const diploma = folder.diplomaDetails;
                  return (
                    <tr key={folder.id} className="transition-colors hover:bg-slate-50/50 group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-blue-600 rounded-xl bg-blue-50 shrink-0">
                            {diploma?.etudiantNom ? diploma.etudiantNom.substring(0, 2).toUpperCase() : '??'}
                          </div>
                          <div>
                            <p className="font-bold text-[#0F172A] text-base">{diploma?.etudiantNom || 'Candidat Anonyme'}</p>
                            <p className="text-xs font-medium text-emerald-600 flex items-center gap-1 mt-0.5">
                              <ShieldCheck size={14} /> Profil Certifié Web3
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-3">
                          <GraduationCap size={20} className="mt-0.5 text-slate-400" />
                          <div>
                            <p className="font-semibold text-[#0F172A]">{diploma?.filiere || 'Filière non précisée'}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Matricule: {diploma?.numeroEnregistrement || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                          <Calendar size={16} className="text-slate-400" /> 
                          {new Date(folder.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button 
                          onClick={() => navigate('/recruiter/verify', { state: { matricule: diploma?.numeroEnregistrement } })}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-orange-600 transition-colors border border-orange-100 bg-orange-50 rounded-xl hover:bg-orange-500 hover:text-white"
                        >
                          Vérifier <ArrowRight size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}