import React from 'react';
import { Users, FileText, MapPin, Star } from 'lucide-react';

const STATS = [
    { icon: FileText, value: '1,500+', label: 'Government Schemes', emoji: '📋' },
    { icon: Users, value: '80 Crore', label: 'Beneficiaries Covered', emoji: '👥' },
    { icon: MapPin, value: '28 States', label: 'All States & UTs', emoji: '🗺️' },
    { icon: Star, value: '12', label: 'Scheme Categories', emoji: '🏆' },
];

export default function StatsBar() {
    return (
        <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, #1A3A8A 100%)',
            padding: '2rem 0',
            overflow: 'hidden',
        }}>
            <div className="section-container" style={{ position: 'relative' }}>
                <div style={{
                    display: 'flex',
                    gap: '1.5rem',
                    overflowX: 'auto',
                    padding: '0.5rem 0',
                    scrollbarWidth: 'none', // for Firefox
                    msOverflowStyle: 'none',  // for IE/Edge
                    WebkitOverflowScrolling: 'touch',
                    scrollSnapType: 'x mandatory',
                }} className="stats-scroll-container">
                    {STATS.map((s, i) => (
                        <div key={s.label} className="stats-item" style={{
                            display: 'flex', alignItems: 'center', gap: '16px',
                            padding: '1rem 1.5rem',
                            borderRadius: '20px',
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            flexShrink: 0,
                            scrollSnapAlign: 'center',
                            minWidth: '240px',
                        }}>
                            <div style={{
                                width: 56, height: 56, borderRadius: 16, flexShrink: 0,
                                background: 'rgba(255,255,255,0.12)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.75rem',
                            }}>
                                <span role="img" aria-label={s.label}>{s.emoji}</span>
                            </div>
                            <div>
                                <div style={{ color: '#FFFFFF', fontWeight: 900, fontSize: '1.6rem', lineHeight: 1.1 }}>{s.value}</div>
                                <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', fontWeight: 500, marginTop: '3px' }}>{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Custom style for hiding scrollbar */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .stats-scroll-container::-webkit-scrollbar {
                        display: none;
                    }
                ` }} />
            </div>
        </div>
    );
}
