import React from 'react';
import Card from '../ui/Card';

const AdminCategorias = ({ categorias, form, setForm, editingId, setEditingId, onSubmit, onDelete, API_BASE }) => {
  return (
    <Card title="Gestión de Categorías" headerColor="info">
      {/* Formulario */}
      <form className="mb-4 row g-2 p-3 bg-light rounded border shadow-sm" onSubmit={e => {
        e.preventDefault();
        onSubmit(form, () => setForm({ nombre: '' }));
      }}>
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Nombre de la categoría (ej. Peluquería)"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100">
            {editingId ? 'Actualizar Categoría' : 'Añadir Categoría'}
          </button>
        </div>
      </form>

      {/* Lista */}
      <ul className="list-group shadow-sm">
        {categorias.map(c => (
          <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span className="fw-bold text-secondary">🏷️ {c.nombre}</span>
            <div className="btn-group">
              <button
                className="btn btn-sm btn-outline-warning"
                onClick={() => { setEditingId(c.id); setForm(c); }}
              >
                ✏️
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(`${API_BASE}/categoria/${c.id}`)}
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default AdminCategorias;