import React, { useMemo, useState } from 'react';

export default function ShapeForm({ onAdd }) {
  const [type, setType] = useState('circle');
  const [radius, setRadius] = useState('');
  const [side, setSide] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [err, setErr] = useState(null);

  const isValid = useMemo(() => {
    if (type === 'circle') return Number(radius) > 0;
    if (type === 'square') return Number(side) > 0;
    if (type === 'rectangle') return Number(width) > 0 && Number(height) > 0;
    return false;
  }, [type, radius, side, width, height]);

  const handleAdd = () => {
    setErr(null);
    if (!isValid) {
      setErr('Please enter valid positive values.');
      return;
    }
    const params =
      type === 'circle' ? { radius: Number(radius) } :
      type === 'square' ? { side: Number(side) } :
      { width: Number(width), height: Number(height) };

    onAdd({ type, params });

    // clear inputs
    setRadius(''); setSide(''); setWidth(''); setHeight('');
  };

  return (
    <div className="card">
      <h3>Create a Shape</h3>
      <label>Shape Type</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="circle">Circle</option>
        <option value="square">Square</option>
        <option value="rectangle">Rectangle</option>
      </select>

      {type === 'circle' && (
        <>
          <label>Radius (px)</label>
          <input type="number" min="1" value={radius} onChange={(e) => setRadius(e.target.value)} />
        </>
      )}
      {type === 'square' && (
        <>
          <label>Side (px)</label>
          <input type="number" min="1" value={side} onChange={(e) => setSide(e.target.value)} />
        </>
      )}
      {type === 'rectangle' && (
        <>
          <label>Width (px)</label>
          <input type="number" min="1" value={width} onChange={(e) => setWidth(e.target.value)} />
          <label>Height (px)</label>
          <input type="number" min="1" value={height} onChange={(e) => setHeight(e.target.value)} />
        </>
      )}
      {err && <div className="error">{err}</div>}
      <button onClick={handleAdd} disabled={!isValid} >Add Shape</button>
    </div>
  );
}
