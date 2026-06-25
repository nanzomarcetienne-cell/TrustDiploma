import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';
import api from '../../services/api'; // Ton instance Axios configurée

const IssueDiploma = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  // Gestion du Glisser-Déposer
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length + files.length > 50) {
      toast.error("Limite dépassée : Vous ne pouvez pas uploader plus de 50 diplômes à la fois.");
      return;
    }
    
    // Filtrage pour ne garder que les PDF
    const newFiles = acceptedFiles.filter(file => file.type === 'application/pdf');
    if (newFiles.length !== acceptedFiles.length) {
      toast.warning("Seuls les fichiers au format PDF sont acceptés.");
    }
    
    setFiles(prev => [...prev, ...newFiles]);
  }, [files]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: {'application/pdf': ['.pdf']},
    maxFiles: 50
  });

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // Envoi vers le Backend (qui orchestrera l'IA et la Blockchain)
  const handleUpload = async () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    toast.info("Analyse IA et Ancrage Blockchain en cours... Veuillez patienter.");

    const formData = new FormData();
    files.forEach(file => {
      formData.append('diplomas', file);
    });

    try {
      // Appel à la route /issue-batch qu'on a configurée dans diplomaRoutes.js
      const response = await api.post('/diplomas/issue-batch', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResults(response.data);
      if(response.data.successCount > 0) {
        toast.success(`Succès : ${response.data.successCount} diplômes ont été ancrés sur la Blockchain !`);
      }
      if(response.data.errors.length > 0) {
        toast.warning(`${response.data.errors.length} documents ont échoué lors de l'analyse ou de l'ancrage.`);
      }
      
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Une erreur critique est survenue lors de l'émission.");
    } finally {
      setIsProcessing(false);
      setFiles([]); // Vide la zone de dépôt après traitement
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 pb-10 animate-fade-in-up">
      
      {/* EN-TÊTE */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-blue-950 md:text-4xl">Émettre une Cohorte</h1>
        <p className="mt-2 text-lg text-gray-500">L'Agent IA extraira les données et le système les ancrera de façon immuable sur la Blockchain.</p>
      </div>

      {/* ZONE DE DRAG & DROP */}
      <div 
        {...getRootProps()} 
        className={`relative flex flex-col items-center justify-center p-14 transition-all duration-300 border-2 border-dashed rounded-[2rem] cursor-pointer bg-white overflow-hidden group shadow-sm ${isDragActive ? 'border-orange-500 bg-orange-50/50 scale-[1.01]' : 'border-gray-300 hover:border-orange-400 hover:bg-gray-50/50 hover:shadow-md'}`}
      >
        <input {...getInputProps()} />
        <div className="absolute w-64 h-64 transition-colors duration-700 rounded-full bg-orange-500/5 blur-3xl -top-10 -right-10 group-hover:bg-orange-500/10"></div>
        
        <div className={`flex items-center justify-center w-24 h-24 mb-6 transition-colors rounded-[2rem] shadow-inner ${isDragActive ? 'bg-orange-100 text-orange-600' : 'bg-blue-50 text-blue-600 group-hover:bg-orange-50 group-hover:text-orange-600'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
        <h3 className="text-2xl font-bold text-blue-950">Glissez-déposez vos diplômes ici</h3>
        <p className="mt-2 text-sm font-medium text-gray-400">ou cliquez pour parcourir vos dossiers</p>
        <div className="px-5 py-2 mt-8 text-xs font-bold tracking-wider text-orange-700 uppercase bg-orange-100 border border-orange-200 rounded-full">Fichiers PDF uniquement • Max 50 par lot</div>
      </div>

      {/* LISTE DES FICHIERS EN ATTENTE */}
      {files.length > 0 && (
        <div className="p-8 bg-white border border-gray-100 shadow-sm rounded-[2rem] animate-fade-in-up">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-blue-950">Fichiers en attente de numérisation <span className="text-orange-500">({files.length}/50)</span></h3>
            <button 
              onClick={handleUpload}
              disabled={isProcessing}
              className="flex items-center gap-3 px-8 py-3.5 text-sm font-bold text-white transition-all shadow-xl bg-gradient-to-r from-blue-950 to-blue-900 rounded-xl hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 active:scale-95"
            >
              {isProcessing ? (
                <><svg className="w-5 h-5 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Intelligence Artificielle en cours...</>
              ) : (
                <><svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Lancer l'Émission Web3</>
              )}
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-4 transition-colors border border-gray-100 rounded-2xl bg-gray-50/50 hover:bg-gray-50">
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="flex-shrink-0 p-2.5 text-red-500 bg-red-100 rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-sm font-bold text-gray-700 truncate">{file.name}</span>
                    <span className="text-xs font-medium text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>
                <button onClick={() => removeFile(index)} disabled={isProcessing} className="p-2 text-gray-400 transition-colors rounded-xl hover:bg-white hover:text-red-500 hover:shadow-sm disabled:opacity-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6h12v12" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RÉSULTATS POST-ÉMISSION */}
      {results && (
        <div className="p-8 bg-white border border-gray-100 shadow-xl rounded-[2rem] animate-fade-in-up">
          <h3 className="mb-6 text-xl font-bold text-blue-950">Rapport du Registre Blockchain</h3>
          <div className="flex gap-4 mb-8">
            <div className="px-5 py-2.5 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              {results.successCount} Ancrages Réussis
            </div>
            {results.errors.length > 0 && (
              <div className="px-5 py-2.5 text-sm font-bold text-red-700 bg-red-50 border border-red-100 rounded-xl">
                {results.errors.length} Échecs (Doublons ou erreurs)
              </div>
            )}
          </div>
          
          {results.diplomas.length > 0 && (
            <div className="overflow-hidden border border-gray-100 rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left bg-white">
                  <thead className="text-[11px] font-bold tracking-widest text-gray-400 uppercase bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-4 border-b border-gray-100">Étudiant</th>
                      <th className="px-6 py-4 border-b border-gray-100">Matricule</th>
                      <th className="px-6 py-4 border-b border-gray-100">Hash Blockchain (Preuve)</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-gray-50">
                    {results.diplomas.map(dip => (
                      <tr key={dip.id} className="transition-colors hover:bg-blue-50/30">
                        <td className="px-6 py-4 font-bold text-blue-950">{dip.etudiantNom}</td>
                        <td className="px-6 py-4 font-mono text-xs text-gray-500">{dip.numeroEnregistrement}</td>
                        <td className="px-6 py-4 font-mono text-xs text-orange-500">
                          <span className="px-3 py-1.5 bg-orange-50 rounded-lg border border-orange-100">
                            {dip.blockchainHash}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
      
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
      `}</style>
    </div>
  );
};

export default IssueDiploma;