import { useState } from 'react'
// El material vive dentro del proyecto para que también forme parte del repositorio.
import javascript from '../theory/javascript.md?raw'
import typescript from '../theory/typescript.md?raw'
import react from '../theory/react.md?raw'
import stateManagement from '../theory/state-management.md?raw'
import webApi from '../theory/web-api.md?raw'
import nestjs from '../theory/nestjs.md?raw'
import databases from '../theory/databases.md?raw'
import architecture from '../theory/architecture.md?raw'
import behavioral from '../theory/behavioral-pm.md?raw'

const documents = [
  { id: 'javascript', label: 'JavaScript', content: javascript, focus: 'Muy frecuente' },
  { id: 'typescript', label: 'TypeScript', content: typescript, focus: 'Muy frecuente' },
  { id: 'react', label: 'React', content: react, focus: 'Muy frecuente' },
  { id: 'state', label: 'Estado y Redux', content: stateManagement, focus: 'Frecuente' },
  { id: 'api', label: 'HTTP y APIs', content: webApi, focus: 'Frecuente' },
  { id: 'nestjs', label: 'NestJS', content: nestjs, focus: 'Frecuente' },
  { id: 'database', label: 'Bases de datos', content: databases, focus: 'Frecuente' },
  { id: 'architecture', label: 'Arquitectura', content: architecture, focus: 'Ampliación Senior' },
  { id: 'behavioral', label: 'PM y comunicación', content: behavioral, focus: 'Frecuente' }
]

function inline(value: string) {
  const parts = value.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => part.startsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part)
}

function Markdown({ content }: { content: string }) {
  const lines = content.split('\n')
  return <div className="theory-content">{lines.map((line, index) => {
    if (line.startsWith('# ')) return <h1 key={index}>{inline(line.slice(2))}</h1>
    if (line.startsWith('## ')) return <h2 key={index}>{inline(line.slice(3))}</h2>
    if (line.startsWith('### ')) return <h3 key={index}>{inline(line.slice(4))}</h3>
    if (line.startsWith('- ')) return <li key={index}>{inline(line.slice(2))}</li>
    if (/^\d+\. /.test(line)) return <li key={index}>{inline(line.replace(/^\d+\. /, ''))}</li>
    if (!line.trim() || line.startsWith('|') || line.startsWith('---')) return null
    return <p key={index}>{inline(line)}</p>
  })}</div>
}

export function TheoryView() {
  const [selectedId, setSelectedId] = useState(documents[0].id)
  const selected = documents.find((document) => document.id === selectedId) ?? documents[0]
  return <section className="theory-page"><header><p className="eyebrow">BIBLIOTECA DE ESTUDIO</p><h1>Teoría</h1><p className="lead">“Muy frecuente” prioriza entrevistas técnicas. “Ampliación Senior” aporta criterio de diseño, contexto y mejores respuestas de seguimiento.</p></header><div className="theory-layout"><nav className="theory-nav" aria-label="Temas teóricos">{documents.map((document) => <button key={document.id} className={selectedId === document.id ? 'active' : ''} onClick={() => setSelectedId(document.id)}><strong>{document.label}</strong><small>{document.focus}</small></button>)}</nav><article><span className="theory-badge">{selected.focus}</span><Markdown content={selected.content} /></article></div></section>
}
