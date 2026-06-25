import React from 'react';  

const AuthLayout = ({ children }) => {
  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      
      {/* Formes décoratives globales d'arrière-plan (S'appliquent au Login et Register) */}
      <div className="absolute top-0 left-0 z-0 w-full origin-top-left transform skew-y-3 pointer-events-none h-96 bg-blue-950/5"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] z-0 pointer-events-none"></div>

      {/* Conteneur principal qui affichera le composant enfant (Login ou Register) */}
      <div className="relative z-10 flex flex-col flex-1 w-full">
        {children}
      </div>

    </div>
  );
};

export default AuthLayout;