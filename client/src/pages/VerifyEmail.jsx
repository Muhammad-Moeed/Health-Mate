
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying'); // 'verifying', 'success', 'error'
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setStatus('error');
      setMessage('No verification token found in URL');
      return;
    }

    // Call API to verify email
    const verifyEmail = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/auth/verify-email?token=${token}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (response.ok) {
          setStatus('success');
          setMessage('Email verified successfully! You can now login.');
          // Redirect to login after 3 seconds
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        } else {
          setStatus('error');
          setMessage(data.message || 'Email verification failed');
        }
      } catch (error) {
        console.error('Verification error:', error);
        setStatus('error');
        setMessage('Network error. Please try again.');
      }
    };

    verifyEmail();
  }, [searchParams, navigate]);

  const getStatusContent = () => {
    switch (status) {
      case 'verifying':
        return (
          <div>
            <h2>Verifying Your Email...</h2>
            <p>Please wait while we verify your email address.</p>
            <div style={{ marginTop: '20px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                border: '4px solid #f3f3f3', 
                borderTop: '4px solid #007bff', 
                borderRadius: '50%', 
                animation: 'spin 1s linear infinite',
                margin: '0 auto'
              }}></div>
            </div>
          </div>
        );
      
      case 'success':
        return (
          <div>
            <h2 style={{ color: '#28a745' }}>✅ Email Verified Successfully!</h2>
            <p>{message}</p>
            <p>Redirecting to login page...</p>
          </div>
        );
      
      case 'error':
        return (
          <div>
            <h2 style={{ color: '#dc3545' }}>❌ Verification Failed</h2>
            <p>{message}</p>
            <button 
              onClick={() => navigate('/signup')}
              style={{
                background: '#007bff',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Go Back to Signup
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={{ 
      color: 'white', 
      textAlign: 'center', 
      marginTop: '50px',
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      {getStatusContent()}
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
