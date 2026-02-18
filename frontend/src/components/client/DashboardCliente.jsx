import React, { useState } from 'react';
import Card from '../ui/Card';

const DashboardCliente = ({
  user,
  citas,
  empresas,
  categorias,
  deleteItem,
  API_BASE,
  setReservaEmpresa,
  getCategoriaNombre,
  onRefresh,
  notify
}) => {
  const [filtro, setFiltro] = useState('');
  const [viewEmpresa, setViewEmpresa] = useState(null);
  const [editingEmpresa, setEditingEmpresa] = useState(null);

  // Para el form de editar la empresa
  const [formEdit, setFormEdit] = useState({
    nombre: '', descripcion: '', direccion: '', web: '', email: '', telefono: '', tiempo_cita: ''
  });

  const filteredEmpresas = empresas.filter(n =>
    n.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    getCategoriaNombre(n.categoria_id).toLowerCase().includes(filtro.toLowerCase())
  );

  // Handlers para el form de editar empresas.
  // Cargamos los datos de la empresa y abrimos el modal al hacer click.
  const handleEditClick = (empresa) => {
    setFormEdit(empresa);
    setEditingEmpresa(empresa);
  };

  // A cada cambio en el form, lo guardamos en el campo que corresponde.
  const handleChange = (e) => {
    setFormEdit({ ...formEdit, [e.target.name]: e.target.value });
  };

  // Enviamos los datos al backend para guardarlos.
  const handleSaveEdit = async () => {
    try {
      const res = await fetch(`${API_BASE}/empresa/${editingEmpresa.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formEdit)
      });

      if (res.ok) {
        notify("¡Empresa actualizada! Recarga la página para ver los cambios."); // Simple feedback
        setEditingEmpresa(null);
        // Hemos pasado la funcion padre fetchDatos como un prop (onRefresh) para este componente, lo llamamos y refrescamos los datos modificados.
        if (onRefresh) {
          await onRefresh();
        }
      } else {
        notify("Error al actualizar la empresa. Intenta de nuevo.", "error");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión.");
    }
  };

  return (
    <div className="row">
      {/*
        Si el usuario esta logado usamos col-md-8 para poner dos elementos, empresas y citas.
        Si el usuario es anonimo usamos col-12 para mostrar solo las empresas.
    */}
      <div className={user ? "col-md-8" : "col-12"}>
        <Card title="Empresas y Servicios" headerColor="primary">
          <div className="mb-4">
            <input
              type="text"
              className="form-control form-control-lg shadow-sm"
              placeholder="Buscar por nombre o categoría..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
            />
          </div>

          <div className="row g-3">
            {filteredEmpresas.map(n => (
              <div key={n.id} className="col-md-6">
                <div className="p-3 border rounded shadow-sm bg-white h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5
                        className="mb-0 text-primary fw-bold"
                        style={{ cursor: 'pointer', textDecoration: 'underline' }}
                        title="Ver más información"
                        onClick={() => setViewEmpresa(n)}
                      >
                        {n.nombre}
                      </h5>
                      <span className="badge bg-soft-primary text-primary border border-primary opacity-75">
                        {getCategoriaNombre(n.categoria_id)}
                      </span>
                    </div>
                    <p className="small text-muted mb-3">
                      <i className="bi bi-clock me-1"></i> Sesiones de {n.tiempo_cita} min.
                    </p>
                    <p className="small text-dark fst-italic border-start border-3 border-primary ps-2">
                      {n.descripcion ? n.descripcion.substring(0, 60) + (n.descripcion.length > 60 ? '...' : '') : 'Sin descripción'}
                    </p>
                  </div>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <button
                      className={`btn w-50 mt-auto shadow-sm mx-1 ${user ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setReservaEmpresa(n)}
                    >
                      {/* {user ? '📅 Reservar Cita' : '🔒 Inicia sesión para Reservar'} */}
                      📅 Reservar Cita
                    </button>

                    {/* Si el usuario es propietario, permitimos editar datos */}
                    {user && user.id === n.usuario_id && (
                      <button
                        className="btn btn-secondary w-50 shadow-sm mx-1"
                        onClick={() => handleEditClick(n)}
                      >
                        ✍🏼 Gestionar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {filteredEmpresas.length === 0 && (
              <div className="text-center py-5 text-muted">
                <p>No se han encontrado empresas.</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {user && (
        <div className="col-md-4">
          <Card title="Mis Próximas Citas" headerColor="dark">
            {citas.length === 0 ? (
              <p className="text-muted text-center py-3">No tienes citas programadas.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {citas.map(c => (
                  <div key={c.id} className="p-3 border-start border-4 border-warning shadow-sm bg-light rounded">
                    <div className="d-flex justify-content-between">
                      <h6 className="mb-1 fw-bold">{c.nombre}</h6>
                      <button
                        className="btn btn-sm text-danger p-0"
                        onClick={() => deleteItem(`${API_BASE}/cita/${c.id}`, "Cita cancelada")}
                      >
                        ❌
                      </button>
                    </div>
                    <div className="small text-secondary">
                      <div><i className="bi bi-calendar-event me-2"></i>{new Date(c.fecha_hora).toLocaleDateString()}</div>
                      <div><i className="bi bi-alarm me-2"></i>{new Date(c.fecha_hora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' })}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Modal de informacion */}
      {viewEmpresa && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold">{viewEmpresa.nombre}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setViewEmpresa(null)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <span className="badge bg-secondary mb-2">{getCategoriaNombre(viewEmpresa.categoria_id)}</span>
                  <p className="lead fs-6">{viewEmpresa.descripcion}</p>
                </div>
                <hr />
                <div className="row g-2 small">
                  <div className="col-6"><strong>📍 Dirección:</strong><br /> {viewEmpresa.direccion}</div>
                  <div className="col-6"><strong>🌐 Web:</strong><br /><a href={`http://${viewEmpresa.web}`} target="_blank" rel="noreferrer">{viewEmpresa.web}</a></div>
                  <div className="col-6"><strong>📧 Email:</strong><br /> {viewEmpresa.email}</div>
                  <div className="col-6"><strong>📞 Teléfono:</strong><br /> {viewEmpresa.telefono}</div>
                </div>
              </div>
              <div className="modal-footer bg-light">
                <button
                  className={`btn ${user ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => {
                    setReservaEmpresa(viewEmpresa);
                    setViewEmpresa(null);
                  }}
                >
                  {user ? '📅 Reservar Ahora' : '📅 Ver Disponibilidad'}
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={() => setViewEmpresa(null)}>Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de edicion de datos de la empresa */}
      {editingEmpresa && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-warning text-dark">
                <h5 className="modal-title fw-bold">✏️ Editando: {editingEmpresa.nombre}</h5>
                <button type="button" className="btn-close" onClick={() => setEditingEmpresa(null)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Nombre Empresa</label>
                    <input className="form-control" name="nombre" value={formEdit.nombre} onChange={handleChange} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Sitio Web</label>
                    <input className="form-control" name="web" value={formEdit.web} onChange={handleChange} />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Descripción</label>
                    <textarea className="form-control" rows="3" name="descripcion" value={formEdit.descripcion} onChange={handleChange}></textarea>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email de Contacto</label>
                    <input className="form-control" name="email" value={formEdit.email} onChange={handleChange} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Teléfono</label>
                    <input className="form-control" name="telefono" value={formEdit.telefono} onChange={handleChange} />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label">Dirección</label>
                    <input className="form-control" name="direccion" value={formEdit.direccion} onChange={handleChange} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Duración Cita (min)</label>
                    <input className="form-control" type="number" name="tiempo_cita" value={formEdit.tiempo_cita} onChange={handleChange} />
                  </div>
                </div>
              </div>
              <div className="modal-footer bg-light">
                <button type="button" className="btn btn-primary" onClick={handleSaveEdit}>💾 Guardar Cambios</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditingEmpresa(null)}>❌ Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
export default DashboardCliente;