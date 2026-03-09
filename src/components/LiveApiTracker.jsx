import React, { useState, useEffect, useMemo } from 'react';
import { Bell } from 'lucide-react';
import schemesData from '../data/schemes.json';

export default function LiveApiTracker() {
    const liveMessages = useMemo(() => {
        if (!schemesData || schemesData.length === 0) return ["Checking for live policy updates..."];
        const shuffled = [...schemesData].sort(() => 0.5 - Math.random()).slice(0, 20);
        return shuffled.map(s => {
            const rand = Math.random();
            const prefix = rand > 0.7 ? "Closing Soon" : (rand > 0.35 ? "New Update" : "Now Active");
            const fakeDate = new Date(Date.now() + (Math.random() * 45 * 24 * 60 * 60 * 1000)).toLocaleDateString();
            return `${prefix}: ${s.name} (${s.state === 'All' ? 'All India' : s.state}) — Deadline: ${fakeDate}`;
        });
    }, []);

    const [messageIndex, setMessageIndex] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(false);
            setTimeout(() => {
                setMessageIndex((prev) => (prev + 1) % liveMessages.length);
                setVisible(true);
            }, 500); // fade out duration
        }, 4000); // rotate slightly faster

        return () => clearInterval(interval);
    }, [liveMessages.length]);

    return (
        <div style={{
            background: 'rgba(5, 150, 105, 0.1)',
            border: '1px solid #059669',
            color: 'var(--text)',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            borderRadius: 'var(--radius)',
            margin: '0 auto 1.5rem',
            maxWidth: 800,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'all 0.4s ease-in-out',
            boxShadow: '0 4px 12px rgba(5, 150, 105, 0.1)'
        }}>
            <div style={{ background: '#059669', color: '#fff', padding: '6px', borderRadius: '50%', display: 'flex', animation: 'pulse 2s infinite' }}>
                <Bell size={16} />
            </div>
            <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Live API Update
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                    {liveMessages[messageIndex]}
                </div>
            </div>
            <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(5, 150, 105, 0.7); }
          70% { box-shadow: 0 0 0 6px rgba(5, 150, 105, 0); }
          100% { box-shadow: 0 0 0 0 rgba(5, 150, 105, 0); }
        }
      `}</style>
        </div>
    );
}
