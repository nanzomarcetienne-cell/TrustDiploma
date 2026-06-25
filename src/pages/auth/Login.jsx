import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const response = await login(formData.email, formData.password);
    
    setLoading(false);

    if (response.success) {
      toast.success("Connexion réussie ! Redirection...");
      
      setTimeout(() => {
        switch(response.role) {
          case 'university':
            navigate('/university/dashboard');
            break;
          case 'recruiter':
            navigate('/recruiter/dashboard');
            break;
          case 'student':
            navigate('/student/dashboard');
            break;
          case 'admin':
            navigate('/admin/dashboard');
            break;
          default:
            navigate('/');
        }
      }, 1000);
      
    } else {
      toast.error(response.message || "Identifiants incorrects.");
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
        <div className="flex w-full max-w-[1280px] overflow-hidden bg-white shadow-2xl rounded-3xl min-h-[680px] relative">
          
          {/* Panneau gauche - Image */}
          <div className="relative hidden overflow-hidden lg:flex lg:w-5/12">
            <div 
              className="absolute inset-0 transition-transform duration-1000 bg-center bg-cover" 
              style={{ backgroundImage: "url('/bg-hero1.jpeg')" }}
            />
            
            {/* Overlays sophistiqués */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-950/75 to-blue-950/90" />
            <div className="absolute inset-0 bg-[radial-gradient(at_center,#00000020_0%,transparent_70%)]" />
            
            <div className="relative z-10 flex flex-col justify-between w-full h-full p-10 md:p-12">
              
              {/* Logo & Navigation */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 shadow-inner bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl">
                    <span className="text-2xl font-bold tracking-tighter text-white">TD</span>
                  </div>
                  <span className="text-3xl font-bold tracking-tighter text-white">
                    Trust<span className="text-orange-400">Diploma</span>
                  </span>
                </div>
                
                <Link 
                  to="/" 
                  className="px-6 py-2.5 text-sm font-medium text-white/90 border border-white/30 hover:border-white/50 backdrop-blur-md rounded-2xl transition-all hover:bg-white/10"
                >
                  Retour au site
                </Link>
              </div>

              {/* Témoignage */}
              <div className="max-w-md">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center justify-center text-2xl font-bold text-white shadow-xl w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl ring-4 ring-white/30">
                    ME
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Marc Etienne</h4>
                    <p className="text-sm text-orange-300">Architecte & Développeur</p>
                  </div>
                </div>
                
                <blockquote className="text-[22px] leading-tight italic text-white/90">
                  "La sécurité de vos données académiques ne doit faire l'objet d'aucun compromis."
                </blockquote>
                
                <div className="pt-8 mt-10 border-t border-white/20">
                  <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-white/60">
                    <div className="flex-1 h-px bg-white/20" />
                    CONFIANCE • SÉCURITÉ • EXCELLENCE
                    <div className="flex-1 h-px bg-white/20" />
                  </div>
                </div>
              </div>

              <div className="text-sm text-white/60">
                Plateforme de certification académique sécurisée par blockchain
              </div>
            </div>
          </div>

          {/* Panneau droit - Formulaire */}
          <div className="flex flex-col justify-center flex-1 p-8 bg-white md:p-12 lg:p-16">
            <div className="w-full max-w-md mx-auto">
              
              {/* En-tête mobile */}
              <div className="flex items-center gap-3 mb-10 lg:hidden">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl">
                  <span className="text-2xl font-bold tracking-tighter text-white">TD</span>
                </div>
                <span className="text-3xl font-bold tracking-tighter text-blue-950">
                  Trust<span className="text-orange-500">Diploma</span>
                </span>
              </div>

              <div className="mb-12">
                <h1 className="mb-3 text-5xl font-bold tracking-tighter md:text-6xl text-blue-950">
                  Bon retour
                </h1>
                <p className="text-xl text-gray-600">
                  Connectez-vous à votre espace sécurisé
                </p>
              </div>

              <form className="space-y-7" onSubmit={handleSubmit}>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Adresse email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com" 
                    className="w-full px-6 py-4 text-base transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 placeholder:text-gray-400"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
                    <a href="#" className="text-sm font-medium text-orange-600 transition-colors hover:text-orange-700">Oublié ?</a>
                  </div>
                  <input 
                    type="password" 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••" 
                    className="w-full px-6 py-4 text-base transition-all border border-gray-200 outline-none bg-gray-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 placeholder:text-gray-400"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 px-8 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white font-semibold text-base rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {loading && <LoadingSpinner />}
                  {loading ? 'Connexion en cours...' : 'Se connecter'}
                </button>
              </form>

              <div className="mt-10 text-center">
                <p className="text-gray-600">
                  Vous n'avez pas encore de compte ?{' '}
                  <Link 
                    to="/register" 
                    className="font-semibold text-orange-600 transition-colors hover:text-orange-700"
                  >
                    Créer un compte
                  </Link>
                </p>
              </div>

              {/* Séparateur optionnel */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 text-xs text-gray-400 bg-white">ou</span>
                </div>
              </div>

              {/* Google Button */}
              <button 
                type="button"
                className="w-full py-4 px-6 bg-white border border-gray-200 hover:border-gray-300 rounded-2xl flex items-center justify-center gap-4 text-sm font-semibold text-gray-800 transition-all hover:shadow-md active:scale-[0.985]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Se connecter avec Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;