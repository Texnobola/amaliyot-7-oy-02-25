import './App.css';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Circle from './shapes/Circle';
import Square from './shapes/Square';
import Triangle from './shapes/Triangle';

import React, { useState, useEffect } from 'react';

function MainTable() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [editShape, setEditShape] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newShape, setNewShape] = useState({ type: 'circle', size: 100, color: 'red' });
  const defaultProps = {
    circle: { size: 100, color: 'red' },
    square: { size: 100, color: 'blue' },
    triangle: { size: 100, color: 'green' }
  };
  const [shapeProps, setShapeProps] = useState(() => {
    const saved = localStorage.getItem('shapeProps');
    return saved ? JSON.parse(saved) : defaultProps;
  });

  useEffect(() => {
    localStorage.setItem('shapeProps', JSON.stringify(shapeProps));
  }, [shapeProps]);

  const handleView = (shape) => {
    navigate(`/${shape}`, { state: shapeProps[shape] });
  };
  const handleEdit = (shape) => {
    setEditShape(shape);
    setModalOpen(true);
  };
  const handleDelete = (shape) => {
    setShapeProps(prev => {
      const updated = { ...prev };
      delete updated[shape];
      return updated;
    });
  };
  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setShapeProps((prev) => ({
      ...prev,
      [editShape]: {
        ...prev[editShape],
        [name]: name === 'size' ? Number(value) : value
      }
    }));
  };
  const handleModalClose = () => {
    setModalOpen(false);
    setEditShape(null);
  };

  return (
    <div className="App">
      <button style={{ marginBottom: 16 }} onClick={() => setAddModalOpen(true)}>Add Shape</button>
      <table>
        <thead>
          <tr>
            <th>Ordinal number</th>
            <th>Name</th>
            <th>Buttons</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(shapeProps).map((shape, idx) => (
            <tr key={shape}>
              <td>{idx + 1}</td>
              <td>{shape.charAt(0).toUpperCase() + shape.slice(1)}</td>
              <td>
                <button onClick={() => handleView(shape)} aria-label={`View ${shape}`}>👁️</button>
                <button onClick={() => handleEdit(shape)} aria-label={`Edit ${shape}`}>✏️</button>
                <button onClick={() => handleDelete(shape)} aria-label={`Delete ${shape}`}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      {modalOpen && (
        <div className="modal" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: 20, borderRadius: 8, minWidth: 300 }}>
            <h2>Edit {editShape && editShape.charAt(0).toUpperCase() + editShape.slice(1)}</h2>
            <label>
              Size:
              <input type="number" name="size" value={shapeProps[editShape].size} min={10} max={300} onChange={handleModalChange} />
            </label>
            <br />
            <label>
              Color:
              <input type="text" name="color" value={shapeProps[editShape].color} onChange={handleModalChange} />
            </label>
            <br />
            <button onClick={handleModalClose}>Save</button>
          </div>
        </div>
      )}

      {}
      {addModalOpen && (
        <div className="modal" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: 20, borderRadius: 8, minWidth: 300 }}>
            <h2>Add Shape</h2>
            <label>
              Type:
              <select name="type" value={newShape.type} onChange={e => setNewShape(s => ({ ...s, type: e.target.value }))}>
                <option value="circle">Circle</option>
                <option value="square">Square</option>
                <option value="triangle">Triangle</option>
              </select>
            </label>
            <br />
            <label>
              Size:
              <input type="number" name="size" value={newShape.size} min={10} max={300} onChange={e => setNewShape(s => ({ ...s, size: Number(e.target.value) }))} />
            </label>
            <br />
            <label>
              Color:
              <input type="text" name="color" value={newShape.color} onChange={e => setNewShape(s => ({ ...s, color: e.target.value }))} />
            </label>
            <br />
            <button onClick={() => {
              setShapeProps(prev => ({ ...prev, [newShape.type]: { size: newShape.size, color: newShape.color } }));
              setAddModalOpen(false);
              setNewShape({ type: 'circle', size: 100, color: 'red' });
            }}>Add</button>
            <button onClick={() => setAddModalOpen(false)} style={{ marginLeft: 8 }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainTable />} />
        <Route path="/circle" element={<Circle />} />
        <Route path="/square" element={<Square />} />
        <Route path="/triangle" element={<Triangle />} />
      </Routes>
    </Router>
  );
}

export default AppWrapper;
