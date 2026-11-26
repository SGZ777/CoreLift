import { useEffect, useMemo, useState } from 'react'
import { TIPOS, dt, hm } from '../lib'

const API_BASE = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

function Manutencoes({ dados, servicos, onSolicitar, onConsertado }) {
  const elevadores = useMemo(() => TIPOS.map((nome, tipo) => {
    const ultimo = dados.reduce((maisRecente, item) => item.tipo === tipo && (!maisRecente || item.ts > maisRecente.ts) ? item : maisRecente, null)
    const servico = servicos[tipo] || {}
    const alertaAtual = ultimo?.status === 2 && ultimo.ts * 1000 > (servico.resolvidoEm || 0)
    return alertaAtual ? { tipo, nome, registro: ultimo, solicitado: (servico.solicitadoEm || 0) > (servico.resolvidoEm || 0) } : null
  }).filter(Boolean), [dados, servicos])

  return (
    <>
      <header className="mb-4"><h1 className="h3 fw-bold mb-1">Manutenções</h1><p className="text-secondary mb-0">Elevadores com alerta crítico que precisam de manutenção.</p></header>
      <section className="card shadow-sm"><div className="card-body">
        <h2 className="h6 fw-bold mb-3">Alertas críticos ativos</h2>
        {!elevadores.length ? <div className="text-center py-5"><div className="ic bg-success mx-auto mb-3"><i className="bi bi-check2" /></div><h3 className="h6 fw-bold">Nenhuma manutenção pendente</h3><p className="text-secondary small mb-0">Elevadores com alerta crítico aparecerão aqui.</p></div> : <div className="table-responsive"><table className="table align-middle mb-0">
          <thead><tr><th>Elevador</th><th>Alerta detectado</th><th>Solicitação</th><th className="text-end">Ação</th></tr></thead>
          <tbody>{elevadores.map(item => <tr key={item.tipo}>
            <td className="fw-semibold">{item.nome}</td>
            <td><span className="badge text-bg-danger">Crítico</span><div className="small text-secondary mt-1">{dt(item.registro.ts)} às {hm(item.registro.ts)}</div></td>
            <td>{item.solicitado ? <span className="badge text-bg-warning">Manutenção solicitada</span> : <span className="text-secondary">Não solicitada</span>}</td>
            <td className="text-end">{item.solicitado ? <button className="btn btn-sm btn-success text-nowrap" type="button" onClick={() => onConsertado(item.tipo)}><i className="bi bi-check2 me-1" />Marcar como consertado</button> : <button className="btn btn-sm btn-outline-primary text-nowrap" type="button" onClick={() => onSolicitar(item.tipo)}><i className="bi bi-wrench-adjustable me-1" />Solicitar manutenção</button>}</td>
          </tr>)}</tbody>
        </table></div>}
      </div></section>
    </>
  )
}

function Usuario() {
  const [usuarios, setUsuarios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_BASE}/usuarios`, { signal: controller.signal })
      .then(resposta => {
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
        return resposta.json()
      })
      .then(linhas => {
        if (!Array.isArray(linhas)) throw new Error('Formato de resposta inválido')
        setUsuarios(linhas)
      })
      .catch(error => {
        if (error.name !== 'AbortError') setErro(error.message)
      })
      .finally(() => setCarregando(false))
    return () => controller.abort()
  }, [])

  return (
    <>
      <header className="mb-4"><h1 className="h3 fw-bold mb-1">Usuários</h1><p className="text-secondary mb-0">Usuários cadastrados no sistema.</p></header>
      <section className="card shadow-sm"><div className="card-body">
        <h2 className="h6 fw-bold mb-3">Lista de usuários</h2>
        {carregando && <div className="text-secondary" role="status"><span className="spinner-border spinner-border-sm me-2" />Carregando usuários...</div>}
        {erro && <div className="alert alert-danger mb-0">Não foi possível carregar os usuários ({erro}).</div>}
        {!carregando && !erro && usuarios.length === 0 && <p className="text-secondary mb-0">Nenhum usuário encontrado.</p>}
        {!carregando && !erro && usuarios.length > 0 && <div className="table-responsive"><table className="table align-middle mb-0">
          <thead><tr><th>Nome</th><th>E-mail</th></tr></thead>
          <tbody>{usuarios.map((usuario, indice) => <tr key={usuario.id ?? usuario.usuarioId ?? `${usuario.email}-${indice}`}>
            <td className="fw-semibold">{usuario.nome}</td><td>{usuario.email}</td>
          </tr>)}</tbody>
        </table></div>}
      </div></section>
    </>
  )
}
export default function Pages({ pagina, dados, servicos, onSolicitar, onConsertado }) {
  if (pagina === 'Manutenções') return <Manutencoes dados={dados} servicos={servicos} onSolicitar={onSolicitar} onConsertado={onConsertado} />
  if (pagina === 'Usuário') return <Usuario />
  return null
}
