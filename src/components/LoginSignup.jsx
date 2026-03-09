import React, { useState } from 'react';

export default function LoginSignup({ onGoHome }) {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [message, setMessage] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            // Mock Login
            setMessage('Logged in successfully!');
            setTimeout(() => onLoginSuccess({ email: formData.email }), 800);
        } else {
            // Mock Signup - Save to localStorage
            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            users.push({ ...formData, date: new Date().toISOString() });
            localStorage.setItem('registeredUsers', JSON.stringify(users));
            setMessage('Account created successfully!');
            setTimeout(() => onLoginSuccess({ email: formData.email }), 1500);
        }
    };

    return (
        <div className="section anim-fade-in" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 150px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="card" style={{ maxWidth: 450, width: '100%', padding: '2.5rem', margin: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)', textAlign: 'center', marginBottom: '0.5rem' }}>
                    {isLogin ? 'Welcome Back' : 'Create an Account'}
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    {isLogin ? 'Login to view your saved schemes.' : 'Join to track your applications and check new eligibility rules.'}
                </p>

                {message && (
                    <div style={{ background: '#D1FAE5', color: '#065F46', padding: '12px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center', fontWeight: 600, fontSize: '0.9rem' }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {!isLogin && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>Full Name</label>
                            <input type="text" name="name" required value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', outline: 'none' }} placeholder="Rahul Kumar" />
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>Email Address</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', outline: 'none' }} placeholder="rahul@example.com" />
                    </div>

                    {!isLogin && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>Phone Number</label>
                            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', outline: 'none' }} placeholder="9876543210" />
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>Password</label>
                        <input type="password" name="password" required value={formData.password} onChange={handleChange} style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', outline: 'none' }} placeholder="••••••••" />
                    </div>

                    <button type="submit" style={{ marginTop: '10px', padding: '14px', borderRadius: '999px', background: 'var(--primary)', color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-mid)'} onMouseLeave={e => e.currentTarget.style.background = 'var(--primary)'}>
                        {isLogin ? 'Login Now' : 'Sign Up'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => setIsLogin(!isLogin)} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer', textDecoration: 'none' }}>
                        {isLogin ? 'Sign Up' : 'Login'}
                    </button>
                </div>
            </div>
        </div>
    );
}
