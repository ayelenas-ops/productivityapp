import React, { useState } from 'react';

const APPS_DEFAULT = [
  { id: 1, name: 'Instagram', emoji: '📸', minutes: 45, limit: 30, color: '#f9a8d4' },
  { id: 2, name: 'TikTok', emoji: '🎵', minutes: 30, limit: 20, color: '#d8b4fe' },
  { id: 3, name: 'WhatsApp', emoji: '💬', minutes: 25, limit: 60, color: '#86efac' },
  { id: 4, name: 'YouTube', emoji: '▶️', minutes: 20, limit: 30, color: '#fdba74' },
];

const fmtTime = (min) => {
  if (min < 60) return `${min}m`;
  return `${Math.floor(min / 60)}h ${min % 60}m`;
};

export default function ScreenTime() {
  const [apps, setApps] = useState(APPS_DEFAULT);
  const [newApp, setNewApp] = useState('');
  const [newMinutes, setNewMinutes] = useState('');
  const [newLimit, setNewLimit] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editMinutes, setEditMinutes] = useState('');

  const totalMinutes = apps.reduce((s, a) => s + a.minutes, 0);
  const overLimitApps = apps.filter(a => a.minutes > a.limit).length;

  const addApp = () => {
    if (!newApp.trim() || !newMinutes) return;
    setApps(prev => [...prev, {
      id: Date.now(), name: newApp.trim(), emoji: '📱',
      minutes: parseInt(newMinutes) || 0,
      limit: parseInt(newLimit) || 60,
      color: '#f9a8d4',
    }]);
    setNewApp(''); setNewMinutes(''); setNewLimit('');
  };

  const saveEdit = (id) => {
    setApps(prev => prev.map(a => a.id === id ? { ...a, minutes: parseInt(editMinutes) || a.minutes } : a));
    setEditingId(null);
  };

  const removeApp = (id) => setApps(prev => prev.filter(a => a.id !== id));

  return (
    <div>
      <h2 className="page-title">📱 Tiempo de Pantalla</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: '1.25rem' }}>
        <div className="card" style={{ textAlign: 'center', background: '#fdf2f8' }}>
          <p style={{ fontSize: '0.72rem', color: '#be185d', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Total hoy</p>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: '#db2777' }}>{fmtTime(totalMinutes)}</p>
        </div>
        <div className="card" style={{ textAlign: 'center', background: overLimitApps > 0 ? '#fff1f2' : '#f0fdf4' }}>
          <p style={{ fontSize: '0.72rem', color: overLimitApps > 0 ? '#be123c' : '#166534', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Pasando límite</p>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: overLimitApps > 0 ? '#f43f5e' : '#22c55e' }}>
            {overLimitApps === 0 ? '✅' : `${overLimitApps} app${overLimitApps > 1 ? 's' : ''}`}
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <p style={{ fontWeight: 700, color: '#be185d', fontSize: '0.85rem', marginBottom: 10 }}>Agregar app 📲</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input className="pink-input" placeholder="Nombre de la app" value={newApp} onChange={e => setNewApp(e.target.value)} style={{ flex: 2, minWidth: 120 }} />
          <input className="pink-input" type="number" placeholder="Min usados" value={newMinutes} onChange={e => setNewMinutes(e.target.value)} style={{ flex: 1, minWidth: 80 }} />
          <input className="pink-input" type="number" placeholder="Límite (min)" value={newLimit} onChange={e => setNewLimit(e.target.value)} style={{ flex: 1, minWidth: 80 }} />
          <button className="pink-btn" onClick={addApp}>+</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {apps.map(app => {
          const pct = Math.min((app.minutes / app.limit) * 100, 100);
          const over = app.minutes > app.limit;
          return (
            <div key={app.id} className="card" style={{ padding: '0.9rem 1.1rem', border: over ? '1.5px solid #fda4af' : undefined }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '1.3rem' }}>{app.emoji}</span>
                  <div>
                    <p style={{ fontWeight: 700, color: '#9d174d', fontSize: '0.9rem' }}>{app.name}</p>
                    <p style={{ fontSize: '0.73rem', color: '#f472b6' }}>límite: {fmtTime(app.limit)}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {editingId === app.id ? (
                    <>
                      <input
                        className="pink-input"
                        type="number"
                        value={editMinutes}
                        onChange={e => setEditMinutes(e.target.value)}
                        style={{ width: 70, padding: '4px 8px' }}
                        autoFocus
                      />
                      <button className="pink-btn" style={{ padding: '4px 10px', fontSize: '0.78rem' }} onClick={() => saveEdit(app.id)}>✓</button>
                    </>
                  ) : (
                    <button
                      onClick={() => { setEditingId(app.id); setEditMinutes(app.minutes.toString()); }}
                      style={{
                        fontWeight: 800, fontSize: '1rem', color: over ? '#f43f5e' : '#db2777',
                        background: 'none', border: 'none', cursor: 'pointer'
                      }}
                    >{fmtTime(app.minutes)} {over ? '⚠️' : ''}</button>
                  )}
                  <button className="delete-btn" onClick={() => removeApp(app.id)}>✕</button>
                </div>
              </div>
              <div style={{ height: 6, background: '#fce7f3', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${pct}%`,
                  background: over ? 'linear-gradient(90deg, #f43f5e, #be123c)' : 'linear-gradient(90deg, #f472b6, #a855f7)',
                  borderRadius: 3, transition: 'width 0.4s ease'
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
