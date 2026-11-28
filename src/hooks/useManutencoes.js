import { useCallback, useEffect, useState } from 'react'
import { apiFetch } from '../api'
import { TIPOS } from '../lib'

const paraMs = valor => valor ? Date.parse(valor) : 0

export function useManutencoes() {
  const [servicos, setServicos] = useState({})
  const [erro, setErro] = useState(null)

  const carregar = useCallback(async () => {
    try {
      const linhas = await apiFetch('/manutencoes')
      const mapa = {}
      linhas.forEach(linha => {
        const tipo = TIPOS.findIndex(nome => nome.toLowerCase() === linha.tipo?.toLowerCase())
        if (tipo >= 0) mapa[tipo] = { solicitadoEm: paraMs(linha.solicitadaEm), resolvidoEm: paraMs(linha.resolvidaEm) }
      })
      setServicos(mapa)
      setErro(null)
    } catch (error) {
      setErro(error.message)
    }
  }, [])

  useEffect(() => { carregar() }, [carregar])

  const atualizar = async (tipo, acao) => {
    const nome = encodeURIComponent(TIPOS[tipo])
    await apiFetch(`/manutencoes/${nome}/${acao}`, { method: 'PUT' })
    await carregar()
  }

  return {
    servicos,
    erro,
    solicitar: tipo => atualizar(tipo, 'solicitar'),
    concluir: tipo => atualizar(tipo, 'concluir'),
  }
}
