import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import apiService from '../services/api';

const EmailVerification = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [message, setMessage] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    
    console.log('EmailVerification: Token from URL:', token);
    
    if (!token) {
      console.log('EmailVerification: No token found');
      setStatus('error');
      setMessage('Lien de vérification invalide. Aucun jeton fourni.');
      return;
    }

    // Always show password reset form when token is present
    // Don't call verifyToken automatically - let user submit the form
    setStatus('success');
    setMessage('Veuillez réinitialiser votre mot de passe en utilisant le formulaire ci-dessous.');
  }, [searchParams]);

  const handleResetPassword = async () => {
    const token = searchParams.get('token');
    if (!token) {
      setStatus('error');
      setMessage('Token invalide');
      return;
    }
    
    if (!newPassword || !confirmPassword) {
      setStatus('error');
      setMessage('Veuillez remplir tous les champs');
      return;
    }
    
    // Password validation: at least one uppercase letter
    if (newPassword && newPassword.length > 0 && !/[A-Z]/.test(newPassword)) {
      setStatus('error');
      setMessage('Le mot de passe doit contenir au moins une majuscule');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setStatus('error');
      setMessage('Les mots de passe ne correspondent pas');
      return;
    }
    
    try {
      const result = await apiService.resetPassword(token, newPassword);
      
      if (result) {
        setStatus('success');
        setMessage('Mot de passe réinitialisé avec succès!');
      } else {
        setStatus('error');
        setMessage('La réinitialisation du mot de passe a échoué.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Une erreur est survenue. Veuillez réessayer plus tard.');
      console.error('Reset password error:', error);
    }
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '48px',
          marginBottom: '20px'
        }}>
          {status === 'loading' && 'Chargement...'}
          {status === 'success' && 'Email Vérifié!'}
          {status === 'error' && 'Échec de la Vérification'}
        </div>
        
        <div style={{
          fontSize: '18px',
          color: status === 'success' ? '#28a745' : status === 'error' ? '#dc3545' : '#6c757d',
          marginBottom: '30px',
          lineHeight: '1.5'
        }}>
          {message}
        </div>
        
        {/* Password Reset Form */}
        {status !== 'loading' && (
          <div style={{ marginBottom: '20px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', textAlign: 'left' }}>
                Nouveau mot de passe:
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Entrez votre nouveau mot de passe"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px'
                }}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', textAlign: 'left' }}>
                Confirmer le mot de passe:
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirmez votre nouveau mot de passe"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px'
                }}
              />
            </div>
            
            <button
              onClick={handleResetPassword}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Réinitialiser le mot de passe
            </button>
          </div>
        )}
        
        {status !== 'loading' && (
          <button
            onClick={handleGoToLogin}
            style={{
              padding: '12px 30px',
              backgroundColor: status === 'success' ? '#28a745' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e: any) => e.target.style.backgroundColor = status === 'success' ? '#218838' : '#0056b3'}
            onMouseOut={(e: any) => e.target.style.backgroundColor = status === 'success' ? '#28a745' : '#007bff'}
          >
            Aller à la page de connexion
          </button>
        )}
        
        {status === 'error' && (
          <p style={{
            marginTop: '20px',
            fontSize: '14px',
            color: '#6c757d'
          }}>
            Si vous continuez à avoir des problèmes, veuillez contacter le support ou demander un nouvel email de vérification depuis votre page de profil.
          </p>
        )}
      </div>
    </div>
  );
};

export default EmailVerification;
