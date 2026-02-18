import React, { useState } from 'react';
import Card from '../ui/Card';

const AdminEmpresas = ({
  empresas,
  categorias,
  usuarios,
  form,
  setForm,
  editingId,
  setEditingId,
  onSubmit,
  onDelete,
  onReservar,
  getCategoriaNombre,
  API_BASE
}) => {

  // Estado para la empresa, si tiene valor mostramos el modal.
  const [viewEmpresa, setViewEmpresa] = useState(null);

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    onSubmit(form, () => setForm({ nombre: '', descripcion: '', cif: '', web: '', direccion: '', telefono: '', email: '', usuario_id: '', categoria_id: '', tiempo_cita: '30' }));
  };

  // Recuperamos el nombre del usuario a partir del id.
  const getUsuarioNombre = (id) => {
    const user = usuarios.find(u => u.id === parseInt(id));
    return user ? user.nombre : 'Desconocido';
  };

  return (
    <Card title="Gestión de Empresas" headerColor="secondary">
      {/* Formulario de gestion de las empresas */}
      <form className="mb-4 row g-2 p-3 bg-light rounded border shadow-sm" onSubmit={handleLocalSubmit}>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Nombre</label>
          <input
            className="form-control form-control-sm"
            placeholder="Joe Burgers"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Descripcion</label>
          <textarea
            className="form-control form-control-sm"
            placeholder="Las mejores hamburguesas con queso"
            rows="3"
            value={form.descripcion}
            onChange={e => setForm({ ...form, descripcion: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">CIF</label>
          <input
            className="form-control form-control-sm"
            placeholder="123456789X"
            value={form.cif}
            onChange={e => setForm({ ...form, cif: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Web</label>
          <input
            className="form-control form-control-sm"
            placeholder="www.joeburguers.com"
            value={form.web}
            onChange={e => setForm({ ...form, web: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Direccion</label>
          <input
            className="form-control form-control-sm"
            placeholder="C/ Falsa 123"
            value={form.direccion}
            onChange={e => setForm({ ...form, direccion: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Telefono</label>
          <input
            className="form-control form-control-sm"
            placeholder="123456789"
            value={form.telefono}
            onChange={e => setForm({ ...form, telefono: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small fw-bold">Email</label>
          <input
            className="form-control form-control-sm"
            placeholder="info@joeburguers.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="col-md-3">
          <label className="form-label small fw-bold">Usuario</label>
          <select
            className="form-select form-select-sm"
            value={form.usuario_id}
            onChange={e => setForm({ ...form, usuario_id: e.target.value })}
            required
          >
            <option value="">Seleccionar...</option>
            {usuarios.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label small fw-bold">Categoría</label>
          <select
            className="form-select form-select-sm"
            value={form.categoria_id}
            onChange={e => setForm({ ...form, categoria_id: e.target.value })}
            required
          >
            <option value="">Seleccionar...</option>
            {categorias.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label small fw-bold">Tiempo Cita (min)</label>
          <select
            className="form-select form-select-sm"
            value={form.tiempo_cita}
            onChange={e => setForm({ ...form, tiempo_cita: e.target.value })}
          >
            <option value="15">15 min</option>
            <option value="30">30 min</option>
            <option value="45">45 min</option>
            <option value="60">60 min</option>
            <option value="60">75 min</option>
            <option value="90">90 min</option>
            <option value="120">120 min</option>
          </select>
        </div>

        <div className="col-md-2 d-flex align-items-end">
          <button className="btn btn-sm btn-primary w-100">
            {editingId ? 'Actualizar' : 'Añadir'}
          </button>
        </div>
      </form>

      {/* Listado de Empresas */}
      <div className="d-flex flex-column gap-2">
        {empresas.map(n => (
          <div key={n.id} className="p-3 border rounded shadow-sm bg-white d-flex justify-content-between align-items-center" style={{ borderLeft: '5px solid #6c757d' }}>
            <div className="flex-grow-1">

              {/* Hacemos clickable el titulo, de manera que lanzamos el modal. */}
              <h6
                className="mb-1 fw-bold text-primary"
                style={{ cursor: 'pointer', textDecoration: 'underline' }}
                title="Ver detalles"
                onClick={() => setViewEmpresa(n)}
              >
                {n.nombre}
              </h6>

              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-secondary opacity-75">
                  🏷️ {getCategoriaNombre(n.categoria_id)}
                </span>
                <span className="badge bg-dark">
                  ⏱️ {n.tiempo_cita} min
                </span>
              </div>
            </div>
            <div className="d-flex gap-1">
              <button
                type="button"
                className="btn btn-sm btn-outline-info"
                title="Probar reserva"
                onClick={() => onReservar(n)}
              >
                📅
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-warning"
                onClick={() => { setEditingId(n.id); setForm(n); }}
              >
                ✏️
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(`${API_BASE}/empresa/${n.id}`)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
        {empresas.length === 0 && (
          <div className="text-center p-4 text-muted">No hay empresas registradas.</div>
        )}
      </div>

      {/* Modal */}
      {viewEmpresa && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-light">
                <h5 className="modal-title fw-bold">ℹ️ Detalles: {viewEmpresa.nombre}</h5>
                <button type="button" className="btn-close" onClick={() => setViewEmpresa(null)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-12">
                     <label className="fw-bold small text-muted">Descripción</label>
                     <div className="p-2 bg-light border rounded">{viewEmpresa.descripcion}</div>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold small text-muted">CIF</label>
                    <p>{viewEmpresa.cif}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold small text-muted">Web</label>
                    <p><a href={`http://${viewEmpresa.web}`} target="_blank" rel="noreferrer">{viewEmpresa.web}</a></p>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold small text-muted">Email</label>
                    <p>{viewEmpresa.email}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold small text-muted">Teléfono</label>
                    <p>{viewEmpresa.telefono}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold small text-muted">Dirección</label>
                    <p>{viewEmpresa.direccion}</p>
                  </div>
                  <div className="col-md-6">
                     <label className="fw-bold small text-muted">Gestor/Usuario</label>
                     <p>{getUsuarioNombre(viewEmpresa.usuario_id)}</p>
                  </div>
                  <div className="col-md-6">
                     <label className="fw-bold small text-muted">Categoría</label>
                     <p>{getCategoriaNombre(viewEmpresa.categoria_id)}</p>
                  </div>
                   <div className="col-md-6">
                     <label className="fw-bold small text-muted">Tiempo Cita</label>
                     <p>{viewEmpresa.tiempo_cita} min</p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setViewEmpresa(null)}>✕ Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </Card>
  );
};

export default AdminEmpresas;