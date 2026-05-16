import React from 'react';
import useEmailVerification from '../hooks/useEmailVerification';

const ProtectedRoute = ({ children }) => {
  const { isLoading } = useEmailVerification();

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f172a 100%)',
        color: 'white',
        fontSize: '18px'
      }}>
        Vérification de l'email...
      </div>
    );
  }

  // If not verified, the hook will automatically redirect
  // If verified, render children
  return children;
};

export default ProtectedRoute;
