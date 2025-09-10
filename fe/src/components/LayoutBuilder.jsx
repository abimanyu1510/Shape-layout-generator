import React, { useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ShapeForm from './ShapeForm.jsx';
import { fetchLayout, saveLayout } from '../utils/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';

function ShapePreview({ shape }) {
  const style = useMemo(() => {
    if (shape.type === 'circle') {
      const d = shape.params.radius * 2;
      return {
        width: `${d}px`,
        height: `${d}px`,
        borderRadius: '50%',
        background: '#e3f2fd',
        border: '2px solid #42a5f5'
      };
    }
    if (shape.type === 'square') {
      const s = shape.params.side;
      return {
        width: `${s}px`,
        height: `${s}px`,
        background: '#e8f5e9',
        border: '2px solid #66bb6a'
      };
    }
    if (shape.type === 'rectangle') {
      const { width, height } = shape.params;
      return {
        width: `${width}px`,
        height: `${height}px`,
        background: '#fff8e1',
        border: '2px solid #ffb300'
      };
    }
    return {};
  }, [shape]);

  return (
    <div className="shape" style={style}>
      <div className="shape-label">
        {shape.type}
      </div>
    </div>
  );
}

export default function LayoutBuilder() {
  const { token, email, logout } = useAuth();
  const [shapes, setShapes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await fetchLayout(token);
        if (mounted) setShapes(data.shapes || []);
      } catch (e) {
        setErr('Failed to load layout');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [token]);

  const addShape = ({ type, params }) => {
    const newShape = { id: uuidv4(), type, params };
    setShapes((prev) => [...prev, newShape]);
  };

  const moveUp = (idx) => {
    if (idx <= 0) return;
    setShapes((prev) => {
      const copy = prev.slice();
      const tmp = copy[idx - 1];
      copy[idx - 1] = copy[idx];
      copy[idx] = tmp;
      return copy;
    });
  };

  const moveDown = (idx) => {
    setShapes((prev) => {
      if (idx >= prev.length - 1) return prev;
      const copy = prev.slice();
      const tmp = copy[idx + 1];
      copy[idx + 1] = copy[idx];
      copy[idx] = tmp;
      return copy;
    });
  };

  const removeShape = (idx) => {
    setShapes((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    setErr(null);
    setMsg(null);
    try {
      setSaving(true);
      const res = await saveLayout(token, shapes);
      alert('Layout saved successfully!');
        setMsg('Layout saved successfully!');
      // Optionally update with normalized response
      setShapes(res.shapes || shapes);
    } catch (e) {
      setErr(e.message || 'Failed to save layout');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading layout...</div>;

  return (
    <div>

      
      <div className="user-row enhanced-user-row">
  <div className="user-info">
    <span className="user-avatar" role="img" aria-label="User">👤</span>
    <span className="user-email">Logged in as: <b>{email}</b></span>
  </div>
  <button className="logout-btn" onClick={logout}>Logout</button>
</div>

      <ShapeForm onAdd={addShape} />

      <div className="card">
        <h3>Layout</h3>
        {shapes.length === 0 && <div>No shapes yet. Add one above.</div>}
        <div className="layout-list">
          {shapes.map((shape, idx) => (
            <div key={shape.id} className="layout-item">
              <ShapePreview shape={shape} />
              <div className="controls">
                <button onClick={() => moveUp(idx)} disabled={idx === 0}>↑</button>
                <button onClick={() => moveDown(idx)} disabled={idx === shapes.length - 1}>↓</button>
                <button className="danger" onClick={() => removeShape(idx)}>Remove</button>
              </div>
              <div className="meta">
                {shape.type === 'circle' && `radius: ${shape.params.radius}px`}
                {shape.type === 'square' && `side: ${shape.params.side}px`}
                {shape.type === 'rectangle' && `width: ${shape.params.width}px, height: ${shape.params.height}px`}
              </div>
            </div>
          ))}
        </div>
        {err && <div className="error">{err}</div>}
        {msg && <div className="success">{msg}</div>}
        <button onClick={handleSave} disabled={saving || shapes.length === 0}>
          {saving ? 'Saving...' : 'Save Layout'}
        </button>
      </div>

      <div className="hint">
        Note: Your layout is saved only when you click "Save Layout".
      </div>
    </div>
  );
}
