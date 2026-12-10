<p align="center">
  <img src="public/CoreLift.png" alt="CoreLift" height="80" />
</p>

<h1 align="center">CoreLift — Dashboard</h1>

<p align="center">
  Sistema de monitoramento de elevadores automotivos para oficinas.<br/>
  Acompanhe temperatura, vibração, rotação e corrente dos equipamentos, receba alertas e gerencie manutenções.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-yellow" />
</p>

---

## 📋 Sobre o projeto

O **CoreLift** coleta leituras dos sensores dos elevadores da oficina e as apresenta em um painel web responsivo (desktop e mobile). O sistema classifica cada leitura como **Normal**, **Atenção** ou **Crítico** e permite solicitar e acompanhar manutenções dos equipamentos em estado crítico.

Este repositório contém o **front-end**. Ele consome uma API REST hospedada na nuvem.

Tipos de equipamento monitorados:

- Elevador Eletromecânico
- Elevador Hidráulico
- Elevador Tesoura

## ✨ Funcionalidades

- **Login** por nome e e-mail cadastrados no banco
- **Dashboard** com:
  - KPIs de registros no período (total, normais, em atenção, críticos)
  - Gráfico de monitoramento por métrica (temperatura, vibração, rotação e corrente)
  - Filtros por período (24h, 7 dias, todo o período), turno (manhã, tarde, noite) e tipo de elevador
  - Status por tipo de elevador, alertas ativos e indicadores de manutenção
  - **Exportação do dashboard em PDF** (A4 paisagem)
- **Manutenções**: lista os elevadores com alerta crítico, permite solicitar manutenção e marcar como consertado
- **Usuários**: lista dos usuários cadastrados
- **Tema claro/escuro** (segue o sistema por padrão)

## 🚦 Limites de alerta

| Métrica           | Unidade | Atenção a partir de | Crítico a partir de |
|-------------------|---------|---------------------|---------------------|
| Temperatura       | °C      | 75                  | 90                  |
| Vibração          | mm/s    | 3,5                 | 4,5                 |
| Rotação           | rpm     | 1700                | 1780                |
| Corrente elétrica | A       | 18                  | 21                  |

Os limites ficam em `src/lib.js` (constante `LIM`).

## 🛠️ Tecnologias

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- [Bootstrap 5](https://getbootstrap.com/) e [Bootstrap Icons](https://icons.getbootstrap.com/)
- [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) para exportar PDF

## 🚀 Como rodar

**Pré-requisitos:** Node.js 18+ e npm.

```bash
git clone https://github.com/SGZ777/CoreLift.git
cd CoreLift
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

### Configurando a API

Por padrão, as requisições vão para `/api`, que o Vite redireciona para `http://localhost:8080` (veja `vite.config.ts`).

Para apontar para a API na nuvem, crie um arquivo `.env` na raiz:

```env
VITE_API_URL=https://sua-api.exemplo.com
```

> O `.env` está no `.gitignore` e não deve ser commitado.

### Scripts

| Comando             | Descrição                              |
|---------------------|----------------------------------------|
| `npm run dev`       | Servidor de desenvolvimento            |
| `npm run build`     | Build de produção em `dist/`           |
| `npm run preview`   | Pré-visualiza o build                  |
| `npm run typecheck` | Checagem de tipos com TypeScript       |

## 🔌 Endpoints consumidos

| Método | Rota                                 | Uso                                   |
|--------|--------------------------------------|---------------------------------------|
| GET    | `/registros`                         | Leituras dos sensores                 |
| GET    | `/usuarios`                          | Login e lista de usuários             |
| GET    | `/manutencoes`                       | Situação das manutenções por tipo     |
| PUT    | `/manutencoes/{tipo}/solicitar`      | Solicita manutenção de um elevador    |
| PUT    | `/manutencoes/{tipo}/concluir`       | Marca a manutenção como concluída     |

### Formato de um registro

O front aceita a entidade `Registro` da API e a normaliza em `src/hooks/useRegistros.js`:

```json
{
  "regId": 1,
  "regDataHora": "2026-11-10T14:30:00",
  "regTipo": { "idTipo": 1, "nomeTipo": "Elevador Eletromecânico" },
  "regTurno": "Tarde",
  "regStatus": { "idStatus": 1, "stSeveridade": "Normal" },
  "regTemperatura": 68.4,
  "regVibracao": 2.9,
  "regRotacao": 1650,
  "regCorrente": 16.2,
  "regHorasOperacao": 1240,
  "regDiasUltimaManutencao": 34,
  "regEficiencia": 92.5,
  "regConformidade": 97.1
}
```

`/manutencoes` deve devolver itens com `tipo`, `solicitadaEm` e `resolvidaEm` (datas ISO ou `null`).

## 📁 Estrutura

```
src/
├── App.jsx              # Login, layout e página do dashboard
├── api.js               # Cliente HTTP e autenticação
├── lib.js               # Constantes (tipos, limites, períodos) e formatadores
├── hooks/
│   ├── useRegistros.js  # Busca e normaliza as leituras
│   └── useManutencoes.js# Busca, solicita e conclui manutenções
└── components/
    ├── Login.jsx
    ├── Sidebar.jsx
    ├── Chart.jsx        # Gráfico de monitoramento
    ├── Panels.jsx       # KPIs, status por tipo, alertas e indicadores
    └── Pages.jsx        # Páginas de Manutenções e Usuários
```
