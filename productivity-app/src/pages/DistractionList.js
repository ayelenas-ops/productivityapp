import React, { useState } from 'react';

const CATEGORIES = ['Redes sociales 📱', 'Pensamientos ☁️', 'Ambiente 🔊', 'Impulsos 🛒', 'Otro 🌀'];

export default function DistractionList() {
  const [distractions, setDistractions] = useState([
    { id: 1, text: 'Revisar Instagram a cada rato', category: 'Redes sociales 📱', count: 5, date: '2025-06-23' },
    { id: 2, text: 'El ruido de la calle', category: 'Ambiente 🔊', count: 2, date: '2025-06-23' },
    { id: 3, text: 'Pensar en que tengo hambre', category: 'Pensamientos ☁️', count: 8, date: '2025-06-23' },
  ]);
  const [newText, setNewText] = useState('');
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);

  const addDistraction = () => {
    if (!newText.trim()) return;
    const existing = distractions.find(d => d.text.toLowerCase() === newText.trim().toLowerCase());
    if (existing) {
      setDistractions(prev => prev.map(d => d.id === existing.id ? { ...d, count: d.count + 1 } : d));
    } else {
      setDistractions(prev => [...prev, {
        id: Date.now(), text: newText.trim(), category: newCategory, count: 1,
        date: new Date().toISOString().split('T')[0],
      }]);
    }
    setNewText('');
  };

  const increment = (id) => setDistractions(prev => prev.map(d => d.id === id ? { ...d, count: d.count + 1 } : d));
  const remove = (id) => setDistractions(prev => prev.filter(d => d.id !== id));

  const sorted = [...distractions].sort((a, b) => b.count - a.count);
  const topDistraction = sorted[0];

  return (
    <div>
      <h2 className="page-title">🚫 Lista de Distracciones</h2>

      {topDistraction && (
        <div className="card" style={{ background: 'linear-gradient(135deg, #fce7f3, #f3e8ff)', border: '1.5px solid #f9a8d4', marginBottom: '1.25rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#be185d', textTransform: 'uppercase', letterSpacing: 1 }}>Tu mayor distracción hoy 👀</p>
          <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#9d174d', marginTop: 4 }}>"{topDistraction.text}"</p>
          <p style={{ fontSize: '0.8rem', color: '#db2777', marginTop: 2 }}>pasó {topDistraction.count} veces — {topDistraction.category}</p>
        </div>
      )}

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <p style={{ fontWeight: 700, color: '#be185d', fontSize: '0.85rem', marginBottom: 10 }}>
          ¿Qué te distrajo? 🙈
          <span style={{ fontWeight: 400, color: '#f472b6', fontSize: '0.78rem', marginLeft: 6 }}>
            (si ya existe, suma +1)
          </span>
        </p>
        <div className="input-row">
          <input
            className="pink-input"
            placeholder="ej: me fui a revisar Twitter..."
            value={newText}
            onChange={e => setNewText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addDistraction()}
          />
          <button className="pink-btn" onClick={addDistraction}>+ Anotar</button>
        </div>
        <select
          className="pink-input"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          style={{ width: '100%', marginTop: 0 }}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {distractions.length === 0 && (
        <div className="empty-state">
          <span className="empty-emoji">🌟</span>
          ¡Hoy sin distracciones! Sos una máquina 💪
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sorted.map((d, i) => (
          <div key={d.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0.85rem 1.1rem' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: i === 0 ? 'linear-gradient(135deg, #ec4899, #a855f7)' : '#fce7f3',
              color: i === 0 ? 'white' : '#ec4899',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 800, flexShrink: 0,
            }}>{i + 1}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight: 700, color: '#9d174d', fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.text}</p>
              <p style={{ fontSize: '0.72rem', color: '#f472b6', marginTop: 2 }}>{d.category}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                onClick={() => increment(d.id)}
                style={{
                  background: '#fce7f3', border: '1.5px solid #f9a8d4', borderRadius: 10,
                  padding: '4px 10px', fontWeight: 800, color: '#db2777', fontSize: '0.85rem',
                }}
              >
                {d.count}×
              </button>
              <button className="delete-btn" onClick={() => remove(d.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>

      {distractions.length > 0 && (
        <div className="card" style={{ marginTop: '1.25rem', background: '#fdf2f8', textAlign: 'center' }}>
          <p style={{ fontSize: '0.82rem', color: '#db2777', fontWeight: 600 }}>
            💡 Total de interrupciones hoy:{' '}
            <strong>{distractions.reduce((s, d) => s + d.count, 0)}</strong>
            {' '} — ¡mañana puede ser menos!
          </p>
        </div>
      )}
    </div>
  );
}
