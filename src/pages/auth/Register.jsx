import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    matricule: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let payload = { role: selectedRole, ...formData };
    let generatedStudentPassword = '';

    // Génération du mot de passe pour l'étudiant
    if (selectedRole === 'student') {
      generatedStudentPassword = Math.floor(100000000 + Math.random() * 900000000).toString();
      payload.password = generatedStudentPassword;
    }

    const response = await register(payload);
    
    setLoading(false);

    if (response.success) {
      if (selectedRole === 'student') {
        const studentEmail = `${formData.matricule}@student.trustdiploma.com`;

        // Toast Étudiant avec boutons de copie (Design avancé)
        toast.info(
          <div className="flex flex-col gap-3 text-[#0F172A]">
            <p className="flex items-center gap-2 text-xl font-bold text-blue-950">🎉 Profil activé !</p>
            <p className="text-sm font-medium text-slate-600">⚠️ Sauvegardez ces identifiants avant de continuer :</p>
            
            <div className="p-3 mt-1 space-y-3 text-sm bg-white border border-blue-100 shadow-sm rounded-2xl">
              
              {/* Champ Email + Bouton Copier */}
              <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email généré</span>
                  <span className="font-mono font-semibold truncate text-blue-950">{studentEmail}</span>
                </div>
                <button 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    navigator.clipboard.writeText(studentEmail); 
                    toast.success("Email copié !", { autoClose: 1500, position: 'bottom-right' }); 
                  }}
                  className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors ml-2 shrink-0"
                  title="Copier l'email"
                >
                  {/* Icône Copier */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </button>
              </div>
              
              {/* Champ Mot de passe + Bouton Copier */}
              <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mot de passe provisoire</span>
                  <span className="font-mono text-lg font-black tracking-widest text-orange-600">{generatedStudentPassword}</span>
                </div>
                <button 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    navigator.clipboard.writeText(generatedStudentPassword); 
                    toast.success("Mot de passe copié !", { autoClose: 1500, position: 'bottom-right' }); 
                  }}
                  className="p-2.5 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-lg transition-colors ml-2 shrink-0"
                  title="Copier le mot de passe"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </button>
              </div>

            </div>
            
            <button 
              onClick={() => { 
                toast.dismiss(); // Ferme le toast
                navigate('/login'); // Redirige
              }}
              className="mt-3 w-full py-3.5 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl text-sm font-bold transition-all shadow-md active:scale-95"
            >
              J'ai copié, me connecter
            </button>
          </div>, 
          { 
            autoClose: false,     // Ne se ferme pas tout seul
            closeOnClick: false,  // Ne se ferme pas quand on clique à côté ou dessus !
            draggable: false,     
            closeButton: false,   // On enlève la petite croix de base car on a notre bouton
            style: { width: '380px', maxWidth: '90vw', padding: '20px' } // Un poil plus large pour être lisible
          }
        );
      } else {
        toast.success("Succès : " + response.message);
        setTimeout(() => navigate('/login'), 1500);
      }
    } else {
      toast.error(response.message || "Erreur lors de l'inscription.");
    }
  };

  const LoadingSpinner = () => (
    <svg className="w-5 h-5 mr-3 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <AuthLayout>
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 md:p-8">
        <div className="w-full max-w-6xl">
          
          {/* Vue 1 : Sélection du rôle */}
          {!selectedRole && (
            <div className="animate-fade-in-up">
              <div className="mb-16 text-center">
                <h1 className="mb-4 text-5xl font-bold tracking-tighter md:text-6xl text-blue-950">
                  Rejoignez le réseau
                </h1>
                <p className="max-w-md mx-auto text-xl text-gray-600">
                  Choisissez votre profil pour commencer votre parcours sécurisé
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {/* Carte Étudiant */}
                <button
                  onClick={() => setSelectedRole('student')}
                  className="group relative h-[420px] rounded-3xl overflow-hidden text-left bg-white shadow-xl border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-[url('/student-bg.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/70 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-end h-full p-10">
                    <div className="flex items-center justify-center w-16 h-16 mb-6 shadow-xl bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                    </div>
                    <h3 className="mb-3 text-3xl font-bold text-white">Étudiant</h3>
                    <p className="text-white/90 text-[15px] leading-relaxed">Activez votre compte pour consulter et partager vos diplômes certifiés.</p>
                  </div>
                </button>

                {/* Carte Université */}
                <button
                  onClick={() => setSelectedRole('university')}
                  className="group relative h-[420px] rounded-3xl overflow-hidden text-left bg-white shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-[url('/uni-bg.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/70 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-end h-full p-10">
                    <div className="flex items-center justify-center w-16 h-16 mb-6 shadow-xl bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    </div>
                    <h3 className="mb-3 text-3xl font-bold text-white">Établissement</h3>
                    <p className="text-white/90 text-[15px] leading-relaxed">Émettez des diplômes blockchain infalsifiables et gérez vos diplômés.</p>
                  </div>
                </button>

                {/* Carte Recruteur */}
                <button
                  onClick={() => setSelectedRole('recruiter')}
                  className="group relative h-[420px] rounded-3xl overflow-hidden text-left bg-white shadow-xl border border-gray-100 hover:border-emerald-200 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-[url('/recruiter-bg.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/70 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-end h-full p-10">
                    <div className="flex items-center justify-center w-16 h-16 mb-6 shadow-xl bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 className="mb-3 text-3xl font-bold text-white">Recruteur</h3>
                    <p className="text-white/90 text-[15px] leading-relaxed">Vérifiez les qualifications instantanément et recrutez en toute confiance.</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Vue 2 : Formulaire */}
          {selectedRole && (
            <div className="relative w-full max-w-lg p-10 mx-auto bg-white shadow-2xl rounded-3xl md:p-14 animate-fade-in-up">
              
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute flex items-center gap-2 px-5 py-3 text-sm font-medium text-gray-500 transition-all bg-white shadow-lg -top-4 -left-4 rounded-2xl hover:text-orange-600 hover:shadow-xl"
              >
                ← Retour aux rôles
              </button>

              <div className="mb-10 text-center">
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 shadow-inner bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl">
                  {selectedRole === 'student' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                  ) : selectedRole === 'university' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-11 h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  )}
                </div>
                
                <h2 className="mb-2 text-4xl font-bold tracking-tighter text-blue-950">
                  {selectedRole === 'student' ? "Activation Étudiant" : "Créer mon compte"}
                </h2>
                <p className="text-gray-600">
                  {selectedRole === 'student' 
                    ? "Vérifions votre identité académique" 
                    : "Remplissez vos informations professionnelles"}
                </p>
              </div>

              {selectedRole === 'student' && (
                <form className="space-y-7" onSubmit={handleSubmit}>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Code d'activation (ID)</label>
                    <input 
                      type="text" 
                      name="matricule"
                      value={formData.matricule}
                      onChange={handleChange}
                      placeholder="Ex: 5" 
                      className="w-full px-6 py-4 tracking-wider transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                      required
                    />
                    <p className="mt-2 text-xs text-gray-500">Saisissez le numéro d'identifiant fourni par votre université.</p>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-300 flex items-center justify-center disabled:opacity-70"
                  >
                    {loading && <LoadingSpinner />}
                    {loading ? 'Vérification en cours...' : 'Activer mon profil'}
                  </button>
                </form>
              )}

              {(selectedRole === 'university' || selectedRole === 'recruiter') && (
                <form className="space-y-7" onSubmit={handleSubmit}>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      {selectedRole === 'university' ? "Nom de l'établissement" : "Nom de l'entreprise"}
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={selectedRole === 'university' ? "Université de Yaoundé I" : "Entreprise SARL"}
                      className="w-full px-6 py-4 transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Email professionnel</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="contact@exemple.com" 
                      className="w-full px-6 py-4 transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Mot de passe</label>
                    <input 
                      type="password" 
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••••••" 
                      className="w-full px-6 py-4 transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-blue-900 to-blue-950 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-300 flex items-center justify-center disabled:opacity-70"
                  >
                    {loading && <LoadingSpinner />}
                    {loading ? 'Création en cours...' : "Créer mon compte"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </AuthLayout>
  );
};

export default Register;