import React, { useState } from 'react';

const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

const defaultHabits = [
  { id: 1, name: 'Tomar agua 💧', emoji: '💧', streak: 3, completedDays: [true, true, true, false, false, false, false] },
  { id: 2, name: 'Ejercicio 🏃‍♀️', emoji: '🏃‍♀️', streak: 1, completedDays: [false, false, false, false, true, false, false] },
  { id: 3, name: 'Leer 📚', emoji: '📚', streak: 5, completedDays: [true, true, true, true, true, false, false] },
  { id: 4, name: 'No redes sociales antes del mediodía 📵', emoji: '📵', streak: 0, completedDays: [false, false, false, false, false, false, false] },
];

export default function HabitTracker() {
  const [habits, setHabits] = useState(defaultHabits);
  const [newHabit, setNewHabit] = useState('');

  const toggleDay = (habitId, dayIdx) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h;
      const completedDays = [...h.completedDays];
      completedDays[dayIdx] = !completedDays[dayIdx];
      const streak = completedDays.reduceRight((acc, v) => {
        if (acc === null && v) return 1;
        if (acc !== null && v) return acc + 1;
        return acc;
      }, null) || 0;
      return { ...h, completedDays, streak };
    }));
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;
    setHabits(prev => [...prev, {
      id: Date.now(),
      name: newHabit.trim(),
      emoji: '🌸',
      streak: 0,
      completedDays: [false, false, false, false, false, false, false],
    }]);
    setNewHabit('');
  };

  const removeHabit = (id) => setHabits(prev => prev.filter(h => h.id !== id));

  const completionPercent = (days) => {
    const done = days.filter(Boolean).length;
    return Math.round((done / 7) * 100);
  };

  return (
    <div>
      <h2 className="page-title">✨ Habit Tracker</h2>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="input-row">
          <input
            className="pink-input"
            placeholder="Nuevo hábito 🌸 (ej: meditar 10 min)"
            value={newHabit}
            onChange={e => setNewHabit(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addHabit()}
          />
          <button className="pink-btn" onClick={addHabit}>+ Agregar</button>
        </div>
      </div>

      {habits.length === 0 && (
        <div className="empty-state">
          <span className="empty-emoji">🦋</span>
          ¡Agregá hábitos para construir tu mejor vida!
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {habits.map(habit => {
          const pct = completionPercent(habit.completedDays);
          return (
            <div key={habit.id} className="card" style={{ padding: '1rem 1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <p style={{ fontWeight: 700, color: '#9d174d', fontSize: '0.95rem' }}>{habit.name}</p>
                  <div style={{ display: 'flex', gap: 6, marginTop: 4, alignItems: 'center' }}>
                    {habit.streak > 0 && (
                      <span className="tag tag-pink">🔥 {habit.streak} días seguidos</span>
                    )}
                    <span className="tag tag-purple">{pct}% esta semana</span>
                  </div>
                </div>
                <button className="delete-btn" onClick={() => removeHabit(habit.id)}>✕</button>
              </div>

              <div style={{ marginBottom: 10 }}>
                <div style={{
                  height: 6, background: '#fce7f3', borderRadius: 3, overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%', width: `${pct}%`,
                    background: 'linear-gradient(90deg, #f472b6, #a855f7)',
                    borderRadius: 3, transition: 'width 0.4s ease'
                  }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                {DAYS.map((day, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleDay(habit.id, idx)}
                    style={{
                      flex: 1, aspectRatio: '1', borderRadius: 10,
                      border: habit.completedDays[idx] ? 'none' : '1.5px solid #fbcfe8',
                      background: habit.completedDays[idx]
                        ? 'linear-gradient(135deg, #ec4899, #a855f7)'
                        : '#fdf2f8',
                      color: habit.completedDays[idx] ? 'white' : '#f9a8d4',
                      fontSize: '0.7rem', fontWeight: 700,
                      cursor: 'pointer', transition: 'all 0.2s',
                      padding: '6px 2px',
                    }}
                  >
                    {habit.completedDays[idx] ? '✓' : day}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
