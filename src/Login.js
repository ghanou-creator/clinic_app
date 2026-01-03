import React, { useState } from 'react';
import { Stethoscope, ShieldCheck, Lock } from 'lucide-react';

// --- بيانات الدخول المعتمدة (يمكنك تغييرها من هنا) ---
const AUTHORIZED_USERS = {
  doctor: {
    email: "dr.admin@clinic.com",
    password: "AdminDoctor2025" // كلمة سر قوية
  },
  assistant: {
    email: "assist.staff@clinic.com",
    password: "StaffAccess2025"
  }
};

const Login = ({ onLogin }) => {
  const [role, setRole] = useState('Doctor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // التحقق من البيانات بناءً على الرتبة المختارة
    const userKey = role.toLowerCase();
    const authorized = AUTHORIZED_USERS[userKey];

    if (email === authorized.email && password === authorized.password) {
      onLogin(role); // دخول ناجح
    } else {
      setError('Invalid Email or Password! Access Denied.');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f172a', direction: 'ltr' }}>
      <div style={{ backgroundColor: 'white', padding: '45px', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ backgroundColor: '#3b82f6', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px' }}>
            <ShieldCheck color="white" size={35} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e293b' }}>Security Gate</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Authorized Personnel Only</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', textAlign: 'center', fontWeight: 'bold', border: '1px solid #fca5a5' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={() => setRole('Doctor')} style={roleBtnStyle(role === 'Doctor')}>Doctor</button>
            <button type="button" onClick={() => setRole('Assistant')} style={roleBtnStyle(role === 'Assistant')}>Assistant</button>
          </div>

          <div style={inputContainer}>
            <input 
              type="email" 
              placeholder="Admin Email" 
              style={loginInputStyle} 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div style={inputContainer}>
            <input 
              type="password" 
              placeholder="Security Password" 
              style={loginInputStyle} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" style={loginBtnStyle}>
            <Lock size={18} style={{marginRight: '8px'}}/> Verify Identity
          </button>
        </form>
      </div>
    </div>
  );
};

const roleBtnStyle = (active) => ({
  flex: 1, padding: '10px', borderRadius: '8px', border: active ? '2px solid #3b82f6' : '1px solid #e2e8f0',
  backgroundColor: active ? '#eff6ff' : '#fff', color: active ? '#3b82f6' : '#64748b',
  cursor: 'pointer', fontWeight: 'bold'
});

const loginInputStyle = { width: '100%', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '16px', boxSizing: 'border-box' };
const inputContainer = { width: '100%' };
const loginBtnStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '15px', backgroundColor: '#1e293b', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };

export default Login;