import React from 'react';
import Card from '../ui/Card';

const AdminCitas = ({ citas, deleteItem, API_BASE }) => {
  return (
    <Card title="Resumen global de citas" headerColor="warning">
      {citas.length === 0 ? (
        <div className="alert alert-info text-center">
          No hay citas.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-sm table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Fecha y Hora</th>
                <th>Usuario</th>
                <th>Empresa</th>
                <th className="text-end">Accion</th>
              </tr>
            </thead>
            <tbody>
              {citas.map(c => (
                <tr key={c.id}>
                  <td>
                    <span className="fw-bold text-dark">
                      {new Date(c.fecha_hora).toLocaleDateString()}
                    </span>
                    <br />
                    <small className="text-muted">
                      {new Date(c.fecha_hora).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </small>
                  </td>
                  <td>
                    <span className="fw-bold">{c.usuario || c.nombre_usuario}</span>
                  </td>
                  <td>
                    <span className="text-primary">{c.empresa || c.nombre}</span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteItem(`${API_BASE}/cita/${c.id}`, "Cita cancelada")}
                      title="Cancelar Cita"
                    >
                      ❌ Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default AdminCitas;