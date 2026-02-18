import React from 'react';

const AuthForm = ({ mode, setMode, onLogin, onRegister, forms, setForms, isModal = false }) => {
  const isLogin = mode === 'login';

  const containerClass = isModal
    ? "card shadow p-4 bg-white"
    : "container d-flex justify-content-center align-items-center vh-100 bg-light";

  const content = (
      <div className={isModal ? "" : "card shadow p-4"} style={{ maxWidth: '400px', width: '100%', margin: isModal ? '0 auto' : undefined }}>
        <h3 className="text-center text-primary mb-3">AlcTech {isLogin ? 'Login' : 'Registro'}</h3>
        <form onSubmit={isLogin ? onLogin : onRegister}>
          {!isLogin && (
            <div className="mb-2">
              <label className="form-label">Nombre</label>
              <input className="form-control" required value={forms.register.nombre}
                onChange={e => setForms.register({...forms.register, nombre: e.target.value})} />
            </div>
          )}
          {/* Dependiendo de si es login o registro modificamos un form especifico. */}
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" required value={isLogin ? forms.login.email : forms.register.email}
              onChange={e => isLogin ? setForms.login({...forms.login, email: e.target.value}) : setForms.register({...forms.register, email: e.target.value})} />
          </div>
          <div className="mb-3">
             <label className="form-label">Password</label>
             <input className="form-control" type="password" required value={isLogin ? forms.login.password : forms.register.password}
               onChange={e => isLogin
                 ? setForms.login({...forms.login, password: e.target.value})
                 : setForms.register({...forms.register, password: e.target.value})}
             />
           </div>

          <button className={`btn btn-${isLogin ? 'primary' : 'success'} w-100`}>
            {isLogin ? 'Entrar' : 'Registrarse'}
          </button>
          <button type="button" className="btn btn-link w-100 mt-2" onClick={() => setMode(isLogin ? 'register' : 'login')}>
            {isLogin ? '¿No tienes cuenta? Regístrate' : '← Volver al Login'}
          </button>
        </form>
      </div>
  );

  if (isModal) return content;

  return (
    <div className={containerClass}>
       {content}
    </div>
  );
};
export default AuthForm;