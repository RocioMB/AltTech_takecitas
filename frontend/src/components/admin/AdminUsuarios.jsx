import React from 'react';
import Card from '../ui/Card';

const AdminUsuarios = ({ usuarios, form, setForm, editingId, setEditingId, onSubmit, onDelete, API_BASE }) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form, () => setForm({ nombre: '', email: '', telefono: '', rol: '', rol_id: 2, password: '' }));
  };

  return (
    <Card title="Directorio de Personal" headerColor="success">
      <form className="mb-4 p-3 bg-light rounded border shadow-sm" onSubmit={handleSubmit}>
        <div className="row g-2">
          <div className="col-md-6">
            <input className="form-control form-control-sm" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
          </div>
          <div className="col-md-6">
            <input className="form-control form-control-sm" type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="col-md-4">
            <input className="form-control form-control-sm" placeholder="Teléfono" value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} />
          </div>
          <div className="col-md-4">
             <select className="form-select form-select-sm" value={form.rol_id} onChange={e => setForm({...form, rol_id: e.target.value})}>
               <option value="2">Cliente</option>
               <option value="1">Admin</option>
             </select>
          </div>
          <div className="col-md-4">
            <input className="form-control form-control-sm" type="password" placeholder="Password (Opcional al editar)" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          </div>
          <div className="col-12 mt-2">
            <button className="btn btn-sm btn-success w-100">{editingId ? 'Actualizar Usuario' : 'Registrar Usuario'}</button>
          </div>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-hover table-sm align-middle">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u.id}>
                <td>{u.nombre} <small className="text-muted d-block">{u.telefono}</small></td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge ${u.rol_id === 'admin' ? 'bg-danger' : 'bg-success'}`}>
                    {u.rol}
                  </span>
                </td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-warning" onClick={() => { setEditingId(u.id); setForm(u); }}>✏️</button>
                    <button className="btn btn-outline-danger" onClick={() => onDelete(`${API_BASE}/usuario/${u.id}`)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default AdminUsuarios;