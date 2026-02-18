import React from 'react';
import Card from '../ui/Card';

const FormReservas = ({
  empresa,
  user,
  users,
  fechaReserva,
  setFechaReserva,
  turnos,
  onRefresh,
  turnoSeleccionado,
  setTurnoSeleccionado,
  usuarioSeleccionado,
  setUsuarioSeleccionado,
  onConfirm,
  onCancel
}) => {

  // Comprobamos si el usuario es admin. Usamos ? en user para evitar que pete si es null.
  const isAdmin = user?.rol === 'admin';
  console.log(empresa)

  return (
    <Card title={<span>Reservando en: <strong>{empresa.nombre}</strong></span>} headerColor="success"
      footer={ <div className='row'><div className='col-12'><button className="btn w-100 btn-outline-secondary" onClick={onCancel}>🔙 Volver</button></div></div>}>
      <div className="row">
        {isAdmin && (
          <div className="col-md-6 mb-3">
            <label className="form-label">Usuario</label>
            <select className="form-select" value={usuarioSeleccionado} onChange={e => setUsuarioSeleccionado(e.target.value)}>
              <option value="">-- Selecciona Cliente --</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
            </select>
          </div>
        )}
        <div className="col-12 col-sm-4 col-md-2 mb-3">
          <label className="form-label">Fecha</label>
          <div className="input-group">
            <input type="date" className="form-control" value={fechaReserva} onChange={e => setFechaReserva(e.target.value)} />
            {/* <button className="btn btn-outline-primary" onClick={onRefresh}>Refrescar</button> */}
          </div>
        </div>
      </div>

      <div className="mb-3 d-flex flex-wrap gap-2">
        {turnos.length > 0 ? (
          turnos.map(s => (
            <button
              key={s.hora}
              disabled={!s.disponible}
              className={`btn btn-sm ${
                !s.disponible
                  ? 'btn-outline-danger'
                  : turnoSeleccionado === s.hora
                    ? 'btn-primary'
                    : 'btn-outline-primary'
              }`}
              onClick={() => setTurnoSeleccionado(s.hora)}>
              {s.hora}
            </button>
          ))
        ) : (
          <div className="alert alert-warning w-100">No hay disponibilidad para este día.</div>
        )}
      </div>

      {/* Desactivamos boton cuando: usuario anonmio, no hay fecha seleccionada o el admin no eligio usuario. */}
      <button
        className={`btn w-100 ${user ? 'btn-success' : 'btn-secondary'}`}
        onClick={user ? onConfirm : null}
        disabled={ !user || !turnoSeleccionado || (isAdmin && !usuarioSeleccionado) }
      >
        { user ? 'Confirmar Cita' : '🔒 Inicia sesión para Confirmar' }
      </button>
    </Card>
  );
};
export default FormReservas;