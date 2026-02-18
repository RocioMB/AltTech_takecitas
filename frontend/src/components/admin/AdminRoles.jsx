import React from 'react';
import Card from '../ui/Card';

const AdminRoles = ({ roles, form, setForm, editingId, setEditingId, onSubmit, onDelete, API_BASE }) => {
  return (
    <Card title="Gestión de Roles" headerColor="info">
      {/* Formulario */}
      <form className="mb-4 row g-2 p-3 bg-light rounded border shadow-sm" onSubmit={e => {
        e.preventDefault();
        onSubmit(form, () => setForm({ nombre: '', tipo: '' }));
      }}>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Nombre del rol (ej. Cliente)"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select form-select-sm"
            value={form.tipo}
            onChange={e => setForm({ ...form, tipo: e.target.value })}
            required
          >
            <option value="" disabled>Tipo de Acceso...</option>
            <option value="admin">Administrador</option>
            <option value="cliente">Cliente</option>
          </select>
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100">
            {editingId ? 'Actualizar Rol' : 'Añadir Rol'}
          </button>
        </div>
      </form>

      {/* Lista */}
      <ul className="list-group shadow-sm">
        {roles.map(rol => (
          <li key={rol.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span className="fw-bold text-secondary">🏷️ {rol.nombre}</span>
            <div className="btn-group">
              <button
                className="btn btn-sm btn-outline-warning"
                onClick={() => { setEditingId(rol.id); setForm(rol); }}
              >
                ✏️
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(`${API_BASE}/rol/${rol.id}`)}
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

export default AdminRoles;