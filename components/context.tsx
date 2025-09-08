import React, { createContext, ReactNode } from 'react';

interface AuthContextProps {
  // Définissez ici les types pour les propriétés de votre contexte si nécessaire
  // Par exemple : user: User | null;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Implémentez ici la logique de votre fournisseur d'authentification si nécessaire

  return (
    <AuthContext.Provider value={''}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;