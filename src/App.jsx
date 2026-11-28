import { useEffect, useMemo, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { useRegistros } from './hooks/useRegistros'
import { useManutencoes } from './hooks/useManutencoes'
import { LIM, PER, TIPOS, avg, dt, f, hm } from './lib'
import { autenticar } from './api'
import Sidebar from './components/Sidebar'
import Chart from './components/Chart'
import Pages from './components/Pages'
import { Alertas, Indicadores, Kpis, TiposLista } from './components/Panels'
import Login from './components/Login'

const Card = ({ titulo, children, className = '' }) => (
  <div className={`card h-100 shadow-sm ${className}`}><div className="card-body"><h2 className="h6 fw-bold mb-3">{titulo}</h2>{children}</div></div>
)

export default function App() {
  const [usuario, setUsuario] = useState(null)
  const [authCarregando, setAuthCarregando] = useState(true)
  const [erroLogin, setErroLogin] = useState('')

  useEffect(() => { setAuthCarregando(false) }, [])

  const entrar = async ({ nome, email }) => {
    setErroLogin('')
    try { setUsuario(await autenticar(nome, email)) }
    catch (erro) { setErroLogin(erro.message) }
  }

  const sair = () => setUsuario(null)

  if (authCarregando) return <main className="login-screen" role="status"><div className="text-center"><span className="spinner-border text-primary mb-3" /><p className="text-secondary mb-0">Verificando sessão...</p></div></main>
  if (!usuario) return <Login onLogin={entrar} erro={erroLogin} />
  return <Painel usuario={usuario} onLogout={sair} />
}

function Painel({ usuario, onLogout }) {
  const { dados, carregando, erro } = useRegistros()
  const { servicos, erro: erroManutencoes, solicitar, concluir } = useManutencoes()
  const [per, setPer] = useState('tudo')
  const [tur, setTur] = useState(-1)
  const [tipo, setTipo] = useState(-1)
  const [met, setMet] = useState('temp')
  const [pagina, setPagina] = useState('Dashboard')
  const [exportando, setExportando] = useState(false)
  const dashboardRef = useRef(null)
  const [tema, setTema] = useState(() => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  useEffect(() => { document.documentElement.dataset.bsTheme = tema }, [tema])
  const alternaTema = () => setTema(t => (t === 'dark' ? 'light' : 'dark'))
  const baixarPdf = async () => {
    if (!dashboardRef.current || exportando) return
    setExportando(true)
    try {
      const canvas = await html2canvas(dashboardRef.current, { scale: 2, backgroundColor: tema === 'dark' ? '#212529' : '#f8f9fa', useCORS: true, ignoreElements: el => el.classList?.contains('pdf-hide') })
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
      const margem = 10
      const largura = pdf.internal.pageSize.getWidth() - margem * 2
      const alturaImagem = canvas.height * largura / canvas.width
      const alturaUtil = pdf.internal.pageSize.getHeight() - margem * 2
      const imagem = canvas.toDataURL('image/jpeg', 0.95)
      for (let deslocamento = 0, paginaPdf = 0; deslocamento < alturaImagem; deslocamento += alturaUtil, paginaPdf++) {
        if (paginaPdf) pdf.addPage()
        pdf.addImage(imagem, 'JPEG', margem, margem - deslocamento, largura, alturaImagem)
      }
      pdf.save(`corelift-dashboard-${new Date().toISOString().slice(0, 10)}.pdf`)
    } catch (e) {
      console.error('Não foi possível gerar o PDF:', e)
    } finally {
      setExportando(false)
    }
  }

  const end = dados.length ? dados[dados.length - 1].ts : 0
  const base = useMemo(() => dados.filter(r => r.ts > end - PER[per][1] && (tur < 0 || r.turno === tur)), [dados, end, per, tur])
  const R = useMemo(() => (tipo < 0 ? base : base.filter(r => r.tipo === tipo)), [base, tipo])
  const bs = PER[per][2]

  return (
    <>
      <nav className="navbar bg-dark sticky-top d-lg-none px-3" data-bs-theme="dark">
        <button className="btn btn-outline-light btn-sm" data-bs-toggle="offcanvas" data-bs-target="#side" aria-controls="side" aria-label="Abrir menu"><i className="bi bi-list fs-5" /></button>
        <img src="/CoreLift.png" alt="CoreLift" className="img-fluid" style={{ maxHeight: 32 }} />
        <button className="btn btn-outline-light btn-sm" onClick={alternaTema} aria-label="Alternar tema"><i className="bi bi-circle-half" /></button>
      </nav>

      <div className="d-lg-flex">
        <Sidebar pagina={pagina} onNavigate={setPagina} usuario={usuario} onLogout={onLogout} />
        <main ref={pagina === 'Dashboard' ? dashboardRef : null} className="flex-grow-1 min-w-0 p-3 p-lg-4">
          {pagina === 'Dashboard' ? <>
          <header className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
            <div>
              <h1 className="h3 fw-bold mb-0">Dashboard</h1>
              <p className="text-secondary mb-0">Visão geral da oficina{end > 0 && ` · último registro em ${dt(end)} às ${hm(end)}`}</p>
            </div>
            <div className="d-flex align-items-center gap-2">
              {end > 0 && <span className="badge text-bg-light border fw-medium py-2 px-3">Dados de {dt(dados[0].ts)} a {dt(end)}/{new Date(end * 1000).getUTCFullYear()}</span>}
              <button className="btn btn-primary btn-sm pdf-hide" onClick={baixarPdf} disabled={carregando || !!erro || !dados.length || exportando}><i className={`bi ${exportando ? 'bi-hourglass-split' : 'bi-file-earmark-pdf'} me-1`} />{exportando ? 'Gerando PDF…' : 'Baixar PDF'}</button>
              <button className="btn btn-outline-secondary btn-sm d-none d-lg-inline-flex pdf-hide" onClick={alternaTema} aria-label="Alternar tema"><i className="bi bi-circle-half" /></button>
            </div>
          </header>

          {carregando && <section className="card shadow-sm loading-state" role="status" aria-live="polite"><div className="card-body text-center py-5"><div className="spinner-border text-primary mb-3" style={{ width: '2.75rem', height: '2.75rem' }} aria-hidden="true" /><h2 className="h6 fw-bold mb-1">Carregando dados</h2><p className="text-secondary small mb-0">Estamos buscando as informações operacionais da sua oficina.</p><span className="visually-hidden">Aguarde enquanto os dados são carregados.</span></div></section>}
          {erro && <div className="alert alert-danger">Não foi possível carregar os registros ({erro}).</div>}
          {!carregando && !erro && !dados.length && <div className="alert alert-warning">Nenhum registro encontrado.</div>}

          {dados.length > 0 && (
            <>
              <div className="row g-2 mb-3">
                <div className="col-12 col-md-auto">
                  <div className="btn-group w-100" role="group" aria-label="Período">
                    {Object.keys(PER).map(k => (
                      <button key={k} type="button" className={`btn btn-sm ${k === per ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setPer(k)}>{PER[k][0]}</button>
                    ))}
                  </div>
                </div>
                <div className="col-12 col-md-auto">
                  <div className="btn-group w-100" role="group" aria-label="Turno">
                    {['Todos', 'Manhã', 'Tarde', 'Noite'].map((t, i) => (
                      <button key={t} type="button" className={`btn btn-sm ${i - 1 === tur ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setTur(i - 1)}>{t}</button>
                    ))}
                  </div>
                </div>
                <div className="col-12 col-md-auto">
                  <select className="form-select" value={tipo} onChange={e => setTipo(+e.target.value)} aria-label="Tipo de equipamento">
                    <option value={-1}>Todos os tipos</option>
                    {TIPOS.map((t, i) => <option key={t} value={i}>{t}</option>)}
                  </select>
                </div>
              </div>

              <Kpis R={R} />

              <section className="row g-3 mb-3">
                <div className="col-12 col-xl-8">
                  <div className="card h-100 shadow-sm"><div className="card-body">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
                      <h2 className="h6 fw-bold mb-0">Monitoramento operacional</h2>
                      <small className="text-secondary">{bs === 900 ? 'Leituras a cada 15 min' : bs === 3600 ? 'Média por hora' : 'Média por dia'}</small>
                    </div>
                    <div className="d-flex gap-2 mb-2 metric-tabs pb-1">
                      {Object.keys(LIM).map(k => (
                        <button key={k} type="button" className={`btn btn-sm rounded-pill ${k === met ? 'btn-outline-primary active fw-semibold' : 'btn-outline-secondary'}`} onClick={() => setMet(k)}>{LIM[k].n} ({LIM[k].u})</button>
                      ))}
                    </div>
                    <Chart R={R} met={met} per={per} />
                    <div className="d-flex flex-wrap column-gap-4 row-gap-1 small text-secondary mt-2">
                      {Object.keys(LIM).map(k => <span key={k}>{LIM[k].n} média: <b className="text-body">{f(avg(R, k), k === 'rot' ? 0 : 1)} {LIM[k].u}</b></span>)}
                    </div>
                  </div></div>
                </div>
                <div className="col-12 col-xl-4"><Card titulo="Status por tipo de elevador"><TiposLista base={base} tipo={tipo} onSelect={t => setTipo(tipo === t ? -1 : t)} /></Card></div>
              </section>

              <section className="row g-3">
                <div className="col-12 col-xl-7"><Card titulo="Alertas ativos"><Alertas R={R} servicos={servicos} /></Card></div>
                <div className="col-12 col-xl-5"><Card titulo="Indicadores e manutenção"><Indicadores R={R} /></Card></div>
              </section>
            </>
          )}
          </> : <>
            {erroManutencoes && pagina === 'ManutenÃ§Ãµes' && <div className="alert alert-danger">NÃ£o foi possÃ­vel carregar as manutenÃ§Ãµes ({erroManutencoes}).</div>}
            <Pages pagina={pagina} dados={dados} servicos={servicos} onSolicitar={solicitar} onConsertado={concluir} />
          </>}
        </main>
      </div>
    </>
  )
}
