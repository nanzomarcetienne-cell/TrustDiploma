import React, { useState } from 'react';
import {
  UploadCloud, Search, CheckCircle2, XCircle, FileText, Loader2,
  ShieldAlert, Fingerprint, AlertTriangle, Ban, Wallet, Link2Off
} from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/recruiter';

// Le backend répond TOUJOURS en 200 avec un champ `verdict`.
// (Une coupure réseau n'est plus interprétée comme une fraude.)
const VERDICTS = {
  authentic:  { theme: 'emerald', Icon: CheckCircle2,  title: 'Document Authentique' },
  revoked:    { theme: 'orange',  Icon: Ban,           title: 'Diplôme Révoqué' },
  not_found:  { theme: 'red',     Icon: XCircle,       title: 'Aucune correspondance' },
  chain_error:{ theme: 'amber',   Icon: Link2Off,      title: 'Présent au registre — ancrage à vérifier' },
  unreadable: { theme: 'slate',   Icon: AlertTriangle, title: 'Document illisible' },
  error:      { theme: 'slate',   Icon: ShieldAlert,   title: 'Erreur de vérification' },
};

const THEME = {
  emerald: { soft: 'bg-emerald-50 border-emerald-100', icon: 'bg-emerald-500 shadow-emerald-500/30', title: 'text-emerald-800', text: 'text-emerald-600', card: 'border-emerald-100/50' },
  orange:  { soft: 'bg-orange-50 border-orange-100',   icon: 'bg-orange-500 shadow-orange-500/30',   title: 'text-orange-800',  text: 'text-orange-600',  card: 'border-orange-100/50' },
  amber:   { soft: 'bg-amber-50 border-amber-100',     icon: 'bg-amber-500 shadow-amber-500/30',     title: 'text-amber-800',   text: 'text-amber-600',   card: 'border-amber-100/50' },
  red:     { soft: 'bg-red-50 border-red-100',         icon: 'bg-red-500 shadow-red-500/30',         title: 'text-red-800',     text: 'text-red-600',     card: 'border-red-100/50' },
  slate:   { soft: 'bg-slate-50 border-slate-200',     icon: 'bg-slate-500 shadow-slate-500/30',     title: 'text-slate-800',   text: 'text-slate-600',   card: 'border-slate-200' },
};

export default function VerifyDiploma() {
  const [activeTab, setActiveTab] = useState('upload');
  const [file, setFile] = useState(null);
  const [matricule, setMatricule] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const authHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) { setFile(e.target.files[0]); setResult(null); }
  };

  const handleVerifyUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true); setResult(null);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const { data } = await axios.post(`${API_BASE}/verify/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', ...authHeader() },
      });
      setResult(data);
    } catch (err) {
      setResult({ verdict: 'error', message: err.response?.data?.message || "Service de vérification indisponible. Réessayez plus tard." });
    } finally { setLoading(false); }
  };

  const handleVerifyMatricule = async (e) => {
    e.preventDefault();
    if (!matricule.trim()) return;
    setLoading(true); setResult(null);
    try {
      const { data } = await axios.post(`${API_BASE}/verify/matricule`,
        { matricule: matricule.trim() }, { headers: authHeader() });
      setResult(data);
    } catch (err) {
      setResult({ verdict: 'error', message: err.response?.data?.message || "Service de vérification indisponible. Réessayez plus tard." });
    } finally { setLoading(false); }
  };

  const cfg = result ? (VERDICTS[result.verdict] || VERDICTS.error) : null;
  const t = cfg ? THEME[cfg.theme] : null;
  const dip = result?.diplomaData;
  const bc = result?.blockchainData;

  return (
    <div className="max-w-4xl mx-auto space-y-8 duration-500 animate-in fade-in">
      <div>
        <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Vérification de Diplôme</h2>
        <p className="mt-2 text-slate-500">
          Analysez un document PDF ou entrez un matricule pour interroger le registre certifié par la Blockchain.
        </p>
      </div>

      <div className="overflow-hidden bg-white border shadow-sm rounded-3xl border-slate-100">
        <div className="flex border-b border-slate-100">
          <button onClick={() => { setActiveTab('upload'); setResult(null); }}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-semibold transition-colors ${activeTab === 'upload' ? 'text-orange-600 border-b-2 border-orange-500 bg-orange-50/30' : 'text-slate-500 hover:bg-slate-50'}`}>
            <UploadCloud size={20} /> Upload Document (PDF)
          </button>
          <button onClick={() => { setActiveTab('matricule'); setResult(null); }}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-semibold transition-colors ${activeTab === 'matricule' ? 'text-orange-600 border-b-2 border-orange-500 bg-orange-50/30' : 'text-slate-500 hover:bg-slate-50'}`}>
            <Search size={20} /> Saisie Matricule
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'upload' && (
            <form onSubmit={handleVerifyUpload} className="space-y-6">
              <div className="relative flex flex-col items-center justify-center p-10 text-center transition-all border-2 border-dashed cursor-pointer border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-orange-300">
                <input type="file" accept="application/pdf" onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                {file ? (
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center w-16 h-16 mb-4 text-orange-600 bg-orange-100 rounded-2xl"><FileText size={32} /></div>
                    <p className="text-lg font-bold text-[#0F172A]">{file.name}</p>
                    <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    <p className="mt-4 text-sm font-semibold text-orange-600 cursor-pointer hover:underline">Changer de fichier</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center w-16 h-16 mb-4 bg-slate-100 text-slate-400 rounded-2xl"><UploadCloud size={32} /></div>
                    <p className="text-lg font-bold text-[#0F172A] mb-1">Glissez et déposez le diplôme ici</p>
                    <p className="text-sm text-slate-500">Format supporté : PDF (Max 5MB)</p>
                  </>
                )}
              </div>
              <button type="submit" disabled={!file || loading}
                className="w-full py-4 bg-[#0F172A] text-white font-bold rounded-2xl hover:bg-[#1e293b] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><Loader2 className="animate-spin" /> Analyse IA & Blockchain...</> : 'Lancer la vérification'}
              </button>
            </form>
          )}

          {activeTab === 'matricule' && (
            <form onSubmit={handleVerifyMatricule} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#0F172A] mb-2">Numéro d'enregistrement (Matricule)</label>
                <div className="relative">
                  <Search className="absolute -translate-y-1/2 left-4 top-1/2 text-slate-400" size={20} />
                  <input type="text" value={matricule} onChange={(e) => setMatricule(e.target.value)}
                    placeholder="Ex : 010L2GYDE/IAI/RC/DAF/DAA/SDGL/24-25"
                    className="w-full py-4 pl-12 pr-4 text-lg transition-all border bg-slate-50 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white" />
                </div>
                <p className="mt-2 text-xs text-slate-400">La comparaison ignore espaces, accents, slashs et la casse.</p>
              </div>
              <button type="submit" disabled={!matricule.trim() || loading}
                className="w-full py-4 bg-[#0F172A] text-white font-bold rounded-2xl hover:bg-[#1e293b] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><Loader2 className="animate-spin" /> Interrogation du registre...</> : 'Vérifier ce matricule'}
              </button>
            </form>
          )}
        </div>
      </div>

      {result && cfg && (
        <div className={`p-8 rounded-3xl border ${t.soft} animate-in slide-in-from-bottom-4`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl text-white shadow-lg ${t.icon}`}><cfg.Icon size={32} /></div>
            <div className="flex-1">
              <h3 className={`text-2xl font-bold ${t.title}`}>{cfg.title}</h3>
              <p className={`mt-1 font-medium ${t.text}`}>{result.message}</p>

              {dip && (
                <div className={`p-6 mt-6 bg-white border shadow-sm rounded-2xl ${t.card}`}>
                  <h4 className="flex items-center gap-2 mb-4 text-xs font-bold tracking-wider uppercase text-slate-400">
                    <Fingerprint size={16} /> Données certifiées du registre
                  </h4>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                    <Field label="Nom du diplômé" value={dip.etudiantNom} />
                    <Field label="Matricule" value={dip.numeroEnregistrement} />
                    <Field label="Filière" value={dip.filiere} />
                    <Field label="Mention" value={dip.mention} />
                    <Field label="Diplôme" value={dip.titre} />
                    <Field label="Période" value={dip.periodeFormation} />
                    <Field label="Naissance" value={dip.etudiantDateLieuNaissance} />
                    <Field label="Date d'obtention" value={dip.dateObtention} />
                  </div>
                  {bc && (
                    <div className="pt-4 mt-6 space-y-2 font-mono text-xs break-all border-t border-slate-100 text-slate-400">
                      <div className="flex items-center gap-2"><Fingerprint size={13} /> Hash : {bc.hash?.slice(0, 26)}…</div>
                      {bc.universityWallet && <div className="flex items-center gap-2"><Wallet size={13} /> Émetteur : {bc.universityWallet?.slice(0, 14)}…</div>}
                      {bc.registeredAt && <div>Ancré le : {new Date(bc.registeredAt).toLocaleString()}</div>}
                    </div>
                  )}
                </div>
              )}

              {(result.verdict === 'not_found' || result.verdict === 'unreadable') && (
                <div className="flex items-start gap-4 p-6 mt-6 bg-white border shadow-sm rounded-2xl border-slate-100">
                  <ShieldAlert className="mt-1 text-slate-400 shrink-0" size={24} />
                  <div className="w-full">
                    <p className="text-sm font-medium text-slate-700">
                      {result.verdict === 'unreadable'
                        ? "Le document n'a pas pu être analysé de façon fiable :"
                        : "Aucune empreinte correspondante. Causes possibles :"}
                    </p>
                    <ul className="mt-2 ml-4 space-y-1 text-sm list-disc text-slate-600">
                      {result.verdict === 'not_found' ? (
                        <>
                          <li>Le document n'a jamais été émis par un établissement reconnu.</li>
                          <li>Le contenu a été modifié (nom, mention, filière…).</li>
                          <li>Le scan diffère trop de l'original (qualité insuffisante).</li>
                        </>
                      ) : (
                        <>
                          <li>Scan flou, partiel ou mal cadré.</li>
                          <li>Document hors du modèle d'attestation reconnu.</li>
                        </>
                      )}
                    </ul>
                    {result.extracted?.anomalies?.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-bold tracking-wider uppercase text-slate-400">Diagnostic IA</p>
                        <ul className="mt-2 space-y-1 text-xs text-slate-500">
                          {result.extracted.anomalies.map((a, i) => <li key={i}>• {a}</li>)}
                        </ul>
                        {typeof result.extracted.conformite === 'number' && (
                          <p className="mt-2 text-xs text-slate-400">Conformité au modèle : {result.extracted.conformite}%</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="font-bold text-[#0F172A]">{value || '—'}</p>
    </div>
  );
}