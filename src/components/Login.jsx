import { useState } from 'react'

export default function Login({ onLogin, erro = '' }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [enviando, setEnviando] = useState(false)

  const entrar = async (evento) => {
    evento.preventDefault()
    setEnviando(true)
    try {
      await onLogin({ nome: nome.trim(), email: email.trim() })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="login-screen">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand">
          <img src="/CoreLiftLogin.png" alt="CoreLift" />
        </div>
        <div className="login-heading">
          <span className="login-eyebrow">PAINEL DE OPERAÇÕES</span>
          <h1 id="login-title">Acesse sua conta</h1>
          <p>Entre com seus dados para acompanhar sua oficina.</p>
        </div>
        <form onSubmit={entrar}>
          {erro && <div className="alert alert-danger py-2" role="alert">{erro}</div>}
          <div className="mb-3">
            <label htmlFor="login-nome" className="form-label">Nome</label>
            <div className="input-group login-input">
              <span className="input-group-text"><i className="bi bi-person" aria-hidden="true" /></span>
              <input id="login-nome" className="form-control" type="text" autoComplete="name" placeholder="Seu nome" value={nome} onChange={evento => setNome(evento.target.value)} required />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="login-email" className="form-label">E-mail</label>
            <div className="input-group login-input">
              <span className="input-group-text"><i className="bi bi-envelope" aria-hidden="true" /></span>
              <input id="login-email" className="form-control" type="email" autoComplete="email" placeholder="voce@empresa.com" value={email} onChange={evento => setEmail(evento.target.value)} required />
            </div>
          </div>
          <button className="btn btn-primary w-100 login-submit" type="submit" disabled={enviando}>
            {enviando ? <><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Consultando cadastro...</> : <>Entrar <i className="bi bi-arrow-right ms-2" aria-hidden="true" /></>}
          </button>
        </form>
        <p className="login-footer mb-0"><i className="bi bi-shield-check me-1" aria-hidden="true" />Acesso ao painel CoreLift</p>
      </section>
    </main>
  )
}
