import React, { useState } from 'react';

const HOURS = Array.from({ length: 18 }, (_, i) => {
  const h = i + 6;
  return `${h.toString().padStart(2, '0')}:00`;
});

const COLORS = [
  { label: 'Rosa', bg: '#fce7f3', border: '#f9a8d4', text: '#9d174d' },
  { label: 'Lila', bg: '#f3e8ff', border: '#d8b4fe', text: '#6b21a8' },
  { label: 'Melocotón', bg: '#ffedd5', border: '#fdba74', text: '#9a3412' },
  { label: 'Menta', bg: '#dcfce7', border: '#86efac', text: '#166534' },
];

export default function Schedule() {
  const [tasks, setTasks] = useState([
    { id: 1, hour: '08:00', task: 'Meditación matutina 🧘‍♀️', colorIdx: 0 },
    { id: 2, hour: '09:00', task: 'Trabajo profundo 💻', colorIdx: 1 },
    { id: 3, hour: '13:00', task: 'Almuerzo + descanso 🥗', colorIdx: 2 },
  ]);
  const [selectedHour, setSelectedHour] = useState('08:00');
  const [taskText, setTaskText] = useState('');
  const [selectedColor, setSelectedColor] = useState(0);

  const addTask = () => {
    if (!taskText.trim()) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now(), hour: selectedHour, task: taskText.trim(), colorIdx: selectedColor }
    ].sort((a, b) => a.hour.localeCompare(b.hour)));
    setTaskText('');
  };

  const removeTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  return (
    <div>
      <h2 className="page-title">📅 Mi Schedule del Día</h2>

      <div className="card">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <select
            className="pink-input"
            style={{ flex: '0 0 auto', width: 120 }}
            value={selectedHour}
            onChange={e => setSelectedHour(e.target.value)}
          >
            {HOURS.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
          <input
            className="pink-input"
            placeholder="¿qué vas a hacer? 💭"
            value={taskText}
            onChange={e => setTaskText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <button className="pink-btn" onClick={addTask}>+ Agregar</button>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: '0.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: '#be185d', fontWeight: 600 }}>Color:</span>
          {COLORS.map((c, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(i)}
              style={{
                width: 22, height: 22, borderRadius: '50%',
                background: c.bg, border: `2.5px solid ${selectedColor === i ? c.text : c.border}`,
                cursor: 'pointer', transition: 'all 0.15s'
              }}
              title={c.label}
            />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {tasks.length === 0 && (
          <div className="empty-state">
            <span className="empty-emoji">🌸</span>
            ¡Agregá tareas para organizar tu día!
          </div>
        )}
        {tasks.map(t => {
          const col = COLORS[t.colorIdx] || COLORS[0];
          return (
            <div key={t.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: col.bg, borderRadius: 14,
              border: `1.5px solid ${col.border}`,
              padding: '0.7rem 1rem',
            }}>
              <span style={{
                fontSize: '0.78rem', fontWeight: 800, color: col.text,
                minWidth: 52, background: 'white',
                padding: '3px 8px', borderRadius: 8,
                border: `1px solid ${col.border}`,
              }}>{t.hour}</span>
              <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: 600, color: col.text }}>{t.task}</span>
              <button className="delete-btn" onClick={() => removeTask(t.id)}>✕</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
