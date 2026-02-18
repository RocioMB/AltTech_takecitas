import React, { useState, useEffect } from 'react';
import Toast from './components/ui/Toast';
import Navbar from './components/ui/Navbar';
import AuthForm from './components/auth/AuthForm';
import FormReservas from './components/booking/FormReservas';
import AdminEmpresas from './components/admin/AdminEmpresas';
import AdminCategorias from './components/admin/AdminCategorias';
import AdminCitas from './components/admin/AdminCitas';
import AdminRoles from './components/admin/AdminRoles';
import AdminUsuarios from './components/admin/AdminUsuarios';
import DashboardCliente from './components/client/DashboardCliente';
import Footer from './components/ui/Footer';

const API_BASE = 'http://localhost:4000/api';

export default function App() {

  // Estado
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const [showLogin, setShowLogin] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [toast, setToast] = useState(null);

  // Datos Globales
  const [empresas, setEmpresas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [citas, setCitas] = useState([]);
  const [roles, setRoles] = useState([]);

  const fechaDeHoy = () => {
    return new Date().toISOString().split('T')[0];
  };

  const [reservaEmpresa, setReservaEmpresa] = useState(null);
  const [fechaReserva, setFechaReserva] = useState(fechaDeHoy());
  const [turnosDisponibles, setTurnosDisponibles] = useState([]);
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState('');

  // Estados de UI
  const [adminTab, setAdminTab] = useState('empresas');
  const [editingId, setEditingId] = useState(null);

  // Estados de Formularios
  const [formLogin, setFormLogin] = useState({ email: '', password: '' });
  const [formRegister, setFormRegister] = useState({ nombre: '', email: '', password: '', telefono: '' });
  const [formEmpresa, setFormEmpresa] = useState({ empresa: '', categoria_id: '', web: '', tiempo_cita: '' });
  const [formCategoria, setFormCategoria] = useState({ nombre: '' });
  const [formRol, setFormRol] = useState({ nombre: '' });
  const [formUsuario, setFormUsuario] = useState({ nombre: '', email: '', telefono: '', rol: 'cliente', password: '' });

  const notify = (message, type = 'success') => setToast({ message, type });

  const fetchTurnos = async (empresaId, fecha) => {
    if (!empresaId || !fecha) return;
    try {
      const res = await fetch(`${API_BASE}/empresa/${empresaId}/turnos?fecha=${fecha}`);
      const data = await res.json();
      if (res.ok) setTurnosDisponibles(data);
      else notify(data.error, "error");
    } catch (err) {
      notify("Error al cargar huecos", "error");
    }
  };

  // Nos traemos los datos diferenciando parte publica y privada.
  const fetchDatos = async () => {
    try {
      // Datos Publicos
      const [resEmpresas, resCategorias] = await Promise.all([
        fetch(`${API_BASE}/empresa`),
        fetch(`${API_BASE}/categoria`)
      ]);
      if (resEmpresas.ok) setEmpresas(await resEmpresas.json());
      if (resCategorias.ok) setCategorias(await resCategorias.json());

      // Datos privados
      if (user) {
        if (user.rol === 'admin') {
          const [resRoles, resUsuarios, resCitas] = await Promise.all([
            fetch(`${API_BASE}/rol`),
            fetch(`${API_BASE}/usuario`),
            fetch(`${API_BASE}/cita`)
          ]);
          if (resRoles.ok) setRoles(await resRoles.json());
          if (resUsuarios.ok) setUsuarios(await resUsuarios.json());
          if (resCitas.ok) setCitas(await resCitas.json());
        } else {
          // Es cliente
          const responseMisCitas = await fetch(`${API_BASE}/cita/usuario/${user.id}`);
          if (responseMisCitas.ok) setCitas(await responseMisCitas.json());
        }
      } else {
        // Si no hay usuario, limpiamos citas para que no se queden datos viejos
        setCitas([]);
      }
    } catch (err) {
      notify("Error de conexión con la base de datos", "error");
    }
  };

  useEffect(() => {
    fetchDatos();
  }, [user]);

  useEffect(() => {
    if (reservaEmpresa && fechaReserva) {
      fetchTurnos(reservaEmpresa.id, fechaReserva);
    }
  }, [fechaReserva, reservaEmpresa]);

  // Handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formLogin)
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      setShowLogin(false);
      notify(`Bienvenido, ${data.nombre}!`);
    } else notify(data.error, 'error');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setReservaEmpresa(null);
  };

  const deleteItem = async (url, successMsg) => {
    if (!window.confirm("¿Seguro?")) return;
    const res = await fetch(url, { method: 'DELETE' });
    if (res.ok) {
      notify(successMsg);
      fetchDatos();
    }
  };
  const handleSubmitGeneral = async (url, body, resetForm) => {
    const method = editingId ? 'PUT' : 'POST';
    const finalUrl = editingId ? `${url}/${editingId}` : url;
    const res = await fetch(finalUrl, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) {
      notify(editingId ? "Actualizado con éxito" : "Creado con éxito");
      setEditingId(null);
      resetForm();
      fetchDatos();
    }
  };

  const handleConfirmarReserva = async () => {
    // Cancelar la reserva si no hya usuario autenticado.
    if (!user) {
      notify("Debes iniciar sesión para reservar", "error");
      setShowLogin(true);
      return;
    }
    const userId = user.rol === 'admin' ? usuarioSeleccionado : user.id;

    if (!userId || !turnoSeleccionado || !fechaReserva) {
      return notify("Faltan datos", "error");
    }

    const res = await fetch(`${API_BASE}/cita`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario_id: userId, empresa_id: reservaEmpresa.id, fecha_hora: `${fechaReserva} ${turnoSeleccionado}:00` })
    });
    if (res.ok) {
      notify("¡Reserva confirmada!");
      setReservaEmpresa(null);
      setFechaReserva(fechaDeHoy());
      setTurnoSeleccionado(null);
      fetchDatos();
    } else {
      const data = await res.json();
      notify(data.error || "Error", "error");
    }
  };

  const getCategoriaNombre = (id) => {
    const cat = categorias.find(c => c.id === parseInt(id));
    return cat ? cat.nombre : "Sin categoría";
  };

  // Interceptamos el intento de reserva.
  const handleIntentoReserva = (empresa) => {
    // if (!user) {
    //   notify("Inicia sesión para reservar tu cita", "warning");
    //   setAuthMode('login');
    //   setShowLogin(true);
    // } else {
      setReservaEmpresa(empresa);
    // }
  };

  return (
    <div className="container mt-4 pb-5 position-relative">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <Navbar
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => { setAuthMode('login'); setShowLogin(true); }}
      />

      {/* Modal para el login con overlay */}
      {showLogin && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 2000,
          display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '450px' }}>
            <button
              className="btn btn-sm btn-light position-absolute top-0 end-0 m-3"
              style={{ zIndex: 2001 }}
              onClick={() => setShowLogin(false)}
            >✕ Cerrar</button>
            <AuthForm
              mode={authMode} setMode={setAuthMode}
              onLogin={handleLogin} onRegister={() => { }}
              forms={{ login: formLogin, register: formRegister }}
              setForms={{ login: setFormLogin, register: setFormRegister }}
              isModal={true}
            />
          </div>
        </div>
      )}

      {reservaEmpresa ? (
        <FormReservas
          empresa={reservaEmpresa} user={user} users={usuarios}
          fechaReserva={fechaReserva} setFechaReserva={setFechaReserva} turnos={turnosDisponibles}
          onRefresh={() => fetchTurnos(reservaEmpresa.id, fechaReserva)}
          turnoSeleccionado={turnoSeleccionado} setTurnoSeleccionado={setTurnoSeleccionado}
          usuarioSeleccionado={usuarioSeleccionado} setUsuarioSeleccionado={setUsuarioSeleccionado}
          onConfirm={handleConfirmarReserva}
          onCancel={() => { setReservaEmpresa(null), setFechaReserva(fechaDeHoy()); setTurnoSeleccionado(null); }}
        />
      ) : (
        <>
          {(!user || user.rol === 'cliente') ? (
            <DashboardCliente
              user={user}
              citas={citas}
              empresas={empresas}
              categorias={categorias}
              deleteItem={deleteItem}
              API_BASE={API_BASE}
              setReservaEmpresa={handleIntentoReserva}
              getCategoriaNombre={getCategoriaNombre}
              onRefresh={fetchDatos}
              notify={notify}
            />
          ) : (
            // Admin
            <div className="row">
              <div className="col-md-3">
                <div className="list-group shadow-sm mb-4">
                  {['empresas', 'categorias', 'roles', 'usuarios', 'citas'].map(tab => (
                    <button
                      key={tab} className={`list-group-item list-group-item-action text-capitalize ${adminTab === tab && 'active'}`}
                      onClick={() => { setAdminTab(tab); setEditingId(null); }}
                    >{tab}</button>
                  ))}
                </div>
              </div>
              <div className="col-md-9">
                {adminTab === 'empresas' && (
                  <AdminEmpresas
                    empresas={empresas} usuarios={usuarios} categorias={categorias} form={formEmpresa} setForm={setFormEmpresa}
                    editingId={editingId} setEditingId={setEditingId} API_BASE={API_BASE}
                    onSubmit={(data, reset) => handleSubmitGeneral(`${API_BASE}/empresa`, data, reset)}
                    onDelete={(url) => deleteItem(url, "Empresa eliminada")}
                    onReservar={setReservaEmpresa} getCategoriaNombre={getCategoriaNombre}
                  />
                )}
                {adminTab === 'categorias' &&
                  <AdminCategorias
                    categorias={categorias} form={formCategoria}
                    setForm={setFormCategoria} editingId={editingId}
                    setEditingId={setEditingId} API_BASE={API_BASE}
                    onSubmit={(data, reset) => handleSubmitGeneral(`${API_BASE}/categoria`, data, reset)}
                    onDelete={(url) => deleteItem(url, "Categoría eliminada")}
                  />}
                {adminTab === 'roles' &&
                  <AdminRoles
                    roles={roles} form={formRol}
                    setForm={setFormRol} editingId={editingId}
                    setEditingId={setEditingId} API_BASE={API_BASE}
                    onSubmit={(data, reset) => handleSubmitGeneral(`${API_BASE}/rol`, data, reset)}
                    onDelete={(url) => deleteItem(url, "Rol eliminado")} />
                }
                {adminTab === 'usuarios' &&
                  <AdminUsuarios
                    usuarios={usuarios} form={formUsuario}
                    setForm={setFormUsuario} editingId={editingId}
                    setEditingId={setEditingId} API_BASE={API_BASE}
                    onSubmit={(data, reset) => handleSubmitGeneral(`${API_BASE}/usuario`, data, reset)}
                    onDelete={(url) => deleteItem(url, "Usuario eliminado")} />
                }
                {adminTab === 'citas' &&
                  <AdminCitas
                    citas={citas} deleteItem={deleteItem} API_BASE={API_BASE} />
                }
              </div>
            </div>
          )}
        </>
      )}
      <Footer />
    </div>
  );
}