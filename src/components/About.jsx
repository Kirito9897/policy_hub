import React from 'react';
import { Shield, Users, Map, Award } from 'lucide-react';

export default function About() {
    return (
        <div className="section anim-fade-up">
            <div className="section-container" style={{ maxWidth: 900 }}>
                <h1 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                    About <span>SarkariHub</span>
                </h1>
                <p style={{ textAlign: 'center', fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: 1.8 }}>
                    SarkariHub is India's smartest gateway to discover and apply for government schemes. We bridge the gap between citizens and benefits through technology.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    {[
                        { icon: Shield, title: 'Trusted Source', desc: 'Aggregating directly from verified central and state portals.' },
                        { icon: Users, title: 'For Everyone', desc: 'Personalized eligibility checks for farmers, students, and businesses.' },
                        { icon: Map, title: 'Pan India', desc: 'Covering schemes across 28 states and 8 union territories.' },
                        { icon: Award, title: 'Free to Use', desc: '100% free forever for all Indian citizens.' }
                    ].map((item, idx) => (
                        <div key={idx} className="card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--surface)' }}>
                            <div style={{ display: 'inline-flex', padding: '1rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '50%', marginBottom: '1rem' }}>
                                <item.icon size={32} />
                            </div>
                            <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text)' }}>{item.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ padding: '3rem', textAlign: 'center', background: 'linear-gradient(135deg, var(--primary) 0%, #1A3A8A 100%)', color: '#fff' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>Our Mission</h2>
                    <p style={{ fontSize: '1.05rem', opacity: 0.9, lineHeight: 1.7 }}>
                        To ensure no citizen is left behind simply because they lacked information. By organizing 1500+ government schemes into a smart, searchable database, we empower individuals to claim what is rightfully theirs.
                    </p>
                </div>
            </div>
        </div>
    );
}
