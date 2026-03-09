import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Sun, Moon, Contrast, Menu, X, Landmark, Search, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
    { key: 'home', href: '#home' },
    { key: 'schemes', href: '#schemes-section', label: 'Browse Schemes' },
    { key: 'eligibility', href: '#eligibility', label: 'Check Eligibility' },
    { key: 'about', href: '#about', label: 'About' },
];

export default function Header({ theme, setTheme, isLoggedIn, onLogout, onOpenEligibility, onGoHome, onGoSchemes, onGoAbout, onGoLogin }) {
    const { i18n } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [langMenuOpen, setLangMenuOpen] = useState(false);

    const toggleLang = (code) => {
        i18n.changeLanguage(code);
        setLangMenuOpen(false);
    };

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 100 }}>
            {/* ── Main Header ── */}
            <div style={{
                background: 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--border)',
                boxShadow: '0 2px 12px rgba(0,45,98,0.08)',
            }}>
                <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', height: 66 }}>
                    {/* Logo */}
                    <button onClick={onGoHome} style={{ background: 'none', border: 'none', padding: 0, display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', textAlign: 'left' }}>
                        <div style={{
                            width: 44, height: 44, borderRadius: 10,
                            background: 'linear-gradient(135deg, var(--primary), #1A56DB)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Landmark size={22} color="#fff" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary)', lineHeight: 1.1 }}>SarkariHub</div>
                            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                                Government Schemes Portal
                            </div>
                        </div>
                    </button>

                    {/* Desktop Nav */}
                    <nav className="desktop-nav" style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '0.25rem' }}>
                        {[
                            { label: 'Home', action: onGoHome },
                            { label: 'Browse Schemes', action: onGoSchemes },
                            { label: 'Check Eligibility', action: onOpenEligibility },
                            { label: 'About', action: onGoAbout },
                        ].map((item) => (
                            <button
                                key={item.label}
                                onClick={item.action}
                                style={{
                                    padding: '8px 14px', borderRadius: 8, color: 'var(--text)', fontWeight: 500,
                                    fontSize: '0.87rem', transition: 'all 0.2s', whiteSpace: 'nowrap',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text)'; }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Right Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
                        {/* Custom Language Dropdown */}
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setLangMenuOpen(!langMenuOpen)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '6px',
                                    padding: '8px 12px', borderRadius: 8,
                                    background: 'var(--surface)', border: '1px solid var(--border)',
                                    color: 'var(--text)', fontWeight: 600, fontSize: '0.87rem',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    boxShadow: 'var(--shadow-card)'
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-hover)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'var(--shadow-card)'; }}
                            >
                                <Globe size={16} color="var(--primary)" />
                                <span className="hide-on-mobile">{i18n.language.toUpperCase()}</span>
                                <ChevronDown size={14} color="var(--text-muted)" />
                            </button>

                            {langMenuOpen && (
                                <div style={{
                                    position: 'absolute', top: '110%', right: 0,
                                    background: 'var(--surface)', border: '1px solid var(--border)',
                                    borderRadius: 12, padding: '8px', width: 140,
                                    boxShadow: 'var(--shadow-hover)', zIndex: 1000,
                                    display: 'flex', flexDirection: 'column', gap: '2px'
                                }}>
                                    {[
                                        { code: 'en', label: 'English' },
                                        { code: 'hi', label: 'हिंदी' },
                                        { code: 'mr', label: 'मराठी' },
                                        { code: 'gu', label: 'ગુજરાતી' },
                                        { code: 'ta', label: 'தமிழ்' },
                                        { code: 'te', label: 'తెలుగు' },
                                    ].map(lang => (
                                        <button
                                            key={lang.code}
                                            onClick={() => toggleLang(lang.code)}
                                            style={{
                                                padding: '8px 12px', borderRadius: 8,
                                                background: i18n.language === lang.code ? 'var(--primary-light)' : 'none',
                                                border: 'none', textAlign: 'left', cursor: 'pointer',
                                                fontSize: '0.9rem', color: i18n.language === lang.code ? 'var(--primary)' : 'var(--text)',
                                                fontWeight: 500, transition: 'background 0.2s',
                                                display: 'flex', alignItems: 'center',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary)'; }}
                                            onMouseLeave={e => { if (i18n.language !== lang.code) { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text)'; } }}
                                        >
                                            {lang.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Auth Button */}
                        <div className="hide-on-mobile">
                            {isLoggedIn ? (
                                <button onClick={onLogout} style={{
                                    padding: '8px 16px', borderRadius: 8, color: 'var(--text)', fontWeight: 600,
                                    fontSize: '0.85rem', background: 'none', border: '1px solid var(--border)', cursor: 'pointer'
                                }}>Logout</button>
                            ) : (
                                <button onClick={onGoLogin} style={{
                                    padding: '8px 16px', borderRadius: 8, color: 'var(--primary)', fontWeight: 700,
                                    fontSize: '0.85rem', background: 'var(--primary-light)', border: 'none', cursor: 'pointer'
                                }}>Login</button>
                            )}
                        </div>

                        {/* CTA */}
                        <button onClick={onOpenEligibility} style={{
                            padding: '8px 18px', borderRadius: 999, background: 'var(--accent)',
                            color: '#fff', fontWeight: 700, fontSize: '0.82rem',
                            border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                            boxShadow: '0 3px 12px rgba(249,115,22,0.3)',
                        }}>
                            Find My Scheme
                        </button>

                        {/* Mobile hamburger */}
                        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" style={{
                            width: 36, height: 36, borderRadius: 8, background: 'var(--primary-light)',
                            border: '1px solid var(--border)', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: 'var(--primary)',
                        }}>
                            {menuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Panel */}
                <div style={{
                    position: 'fixed', top: 0, right: menuOpen ? 0 : '-100%',
                    width: 'min(300px, 85vw)', height: '100vh',
                    background: 'var(--surface)', zIndex: 1000,
                    boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
                    transition: 'right 0.3s ease-in-out',
                    display: 'flex', flexDirection: 'column',
                    padding: '1.5rem',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div style={{ fontWeight: 800, color: 'var(--primary)' }}>SarkariHub</div>
                        <button onClick={() => setMenuOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[
                            { label: 'Home', action: onGoHome },
                            { label: 'Browse Schemes', action: onGoSchemes },
                            { label: 'Check Eligibility', action: onOpenEligibility },
                            { label: 'About', action: onGoAbout },
                        ].map((item) => (
                            <button
                                key={item.label}
                                onClick={() => { item.action(); setMenuOpen(false); }}
                                style={{
                                    textAlign: 'left', padding: '12px 16px', borderRadius: 10,
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    fontSize: '1rem', fontWeight: 600, color: 'var(--text)',
                                    transition: 'background 0.2s',
                                }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {isLoggedIn ? (
                            <button onClick={() => { onLogout(); setMenuOpen(false); }} style={{
                                padding: '14px', borderRadius: 12, background: 'var(--surface)',
                                border: '1px solid var(--border)', color: 'var(--text)', fontWeight: 700, cursor: 'pointer'
                            }}>Logout Account</button>
                        ) : (
                            <button onClick={() => { onGoLogin(); setMenuOpen(false); }} style={{
                                padding: '14px', borderRadius: 12, background: 'var(--primary)',
                                color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer'
                            }}>Login / Sign Up</button>
                        )}
                        <button onClick={() => { onOpenEligibility(); setMenuOpen(false); }} style={{
                            padding: '14px', borderRadius: 12, background: 'var(--accent)',
                            color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(249,115,22,0.3)',
                        }}>
                            Find My Scheme →
                        </button>
                    </div>
                </div>

                {/* Overlay */}
                {menuOpen && (
                    <div
                        onClick={() => setMenuOpen(false)}
                        style={{
                            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(4px)', zIndex: 999,
                            animation: 'fadeIn 0.3s ease',
                        }}
                    />
                )}
            </div>
        </header>
    );
}
