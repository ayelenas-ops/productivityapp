import React, { useState } from 'react';

const EXAMPLES = [
  'Decirle que sí a planes que no quiero',
  'Revisar el teléfono en la cama',
  'Trabajar los fines de semana',
  'Comparar mi progreso con el de otros',
  'Pedir disculpas por ocupar espacio',
];

export default function NoList() {
  const [items, setItems] = useState([
    { id: 1, text: 'Decir que sí cuando quiero decir que no', checked: false, category: 'límites' },
    { id: 2, text: 'Mirar el celular al despertar', checked: true, category: 'mañana' },
    { id: 3, text: 'Procrastinar mandando mensajes difíciles', checked: false, category: 'hábitos' },
  ]);
  const [newItem, setNewItem] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const addItem = () => {
    if (!newItem.trim()) return;
    setItems(prev => [...prev, {
      id: Date.now(), text: newItem.trim(),
      category: newCategory.trim() || 'general',
      checked: false,
    }]);
    setNewItem(''); setNewCategory('');
  };

  const toggle = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id));

  const active = items.filter(i => !i.checked);
  const done = items.filter(i => i.checked);

  return (
    <div>
      <h2 className="page-title">💅 Mi Lista de NO</h2>

      <div className="card" style={{ background: 'linear-gradient(135deg, #fce7f3, #f3e8ff)', border: '1.5px solid #f9a8d4', marginBottom: '1.25rem' }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#9d174d', marginBottom: 6 }}>
          ¿Qué es la lista de NO? 🌸
        </p>
        <p style={{ fontSize: '0.82rem', color: '#be185d', lineHeight: 1.6 }}>
          Cosas que <strong>decidiste no hacer más</strong> para proteger tu energía, tiempo y bienestar. Cada "no" a lo que no te sirve es un "sí" a vos misma 💕
        </p>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="input-row">
          <input
            className="pink-input"
            placeholder="Algo que ya no vas a hacer 🚫"
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addItem()}
          />
          <button className="pink-btn" onClick={addItem}>+ Agregar</button>
        </div>
        <input
          className="pink-input"
          placeholder="Categoría (ej: límites, trabajo, mañana...)"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          style={{ width: '100%' }}
        />
      </div>

      {items.length === 0 && (
        <div className="empty-state">
          <span className="empty-emoji">💖</span>
          Empezá tu lista de límites saludables
        </div>
      )}

      {active.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#be185d', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Mis compromisos 🎀
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {active.map(item => (
              <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '0.85rem 1.1rem' }}>
                <button
                  onClick={() => toggle(item.id)}
                  style={{
                    width: 22, height: 22, borderRadius: '50%', flexShrink: 0, marginTop: 2,
                    border: '2px solid #f9a8d4', background: 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, color: '#9d174d', fontSize: '0.9rem', lineHeight: 1.4 }}>
                    ❌ {item.text}
                  </p>
                  <span className="tag tag-pink" style={{ marginTop: 4, display: 'inline-block' }}>{item.category}</span>
                </div>
                <button className="delete-btn" onClick={() => remove(item.id)}>✕</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {done.length > 0 && (
        <div>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#a855f7', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            ✅ Lo estoy logrando!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {done.map(item => (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '0.75rem 1.1rem', borderRadius: 14,
                background: '#f0fdf4', border: '1.5px solid #bbf7d0', opacity: 0.85,
              }}>
                <button
                  onClick={() => toggle(item.id)}
                  style={{
                    width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                    border: 'none', background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'white', fontSize: '0.75rem',
                  }}
                >✓</button>
                <p style={{ flex: 1, textDecoration: 'line-through', color: '#16a34a', fontSize: '0.87rem' }}>{item.text}</p>
                <button className="delete-btn" onClick={() => remove(item.id)}>✕</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: '1.5rem', background: '#fdf2f8' }}>
        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#be185d', marginBottom: 8 }}>✨ Ideas para tu lista de NO:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setNewItem(ex)}
              style={{
                textAlign: 'left', background: 'white', border: '1px solid #fce7f3',
                borderRadius: 10, padding: '6px 10px',
                color: '#db2777', fontSize: '0.8rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              + {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
