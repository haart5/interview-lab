import { useEffect, useMemo, useState } from 'react'
import { exercises, type Category, type Exercise } from './exercises'
import { PracticePreview } from './practice/PracticePreview'
import { TheoryView } from './TheoryView'

type Page = 'home' | 'theory' | 'practice'
const categories: Array<Category | 'Todo'> = ['Todo', 'Algoritmos', 'Lógica', 'React + API']
const resolvedKey = 'interview-lab:resolved-exercises'
const pageKey = 'interview-lab:current-page'
const practiceCategoryKey = 'interview-lab:practice-category'
const selectedExerciseKey = 'interview-lab:selected-exercise'

function loadResolved(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(resolvedKey) ?? '{}') as Record<string, boolean> }
  catch { return {} }
}

function loadPage(): Page {
  const savedPage = localStorage.getItem(pageKey)

  // Solo restauramos páginas que existen. Si localStorage tiene otro valor,
  // usamos Inicio para evitar que la app quede sin contenido.
  return savedPage === 'theory' || savedPage === 'practice' ? savedPage : 'home'
}

function loadPracticeCategory(): Category | 'Todo' {
  const savedCategory = localStorage.getItem(practiceCategoryKey)

  return categories.includes(savedCategory as Category | 'Todo')
    ? savedCategory as Category | 'Todo'
    : 'Todo'
}

function loadSelectedExercise(): string {
  const savedExerciseId = localStorage.getItem(selectedExerciseKey)

  return exercises.some((exercise) => exercise.id === savedExerciseId)
    ? savedExerciseId
    : exercises[0].id
}

function ExerciseView() {
  // Se restauran después de un refresh o de un guardado con Vite.
  const [category, setCategory] = useState<Category | 'Todo'>(loadPracticeCategory)
  const [selectedId, setSelectedId] = useState(loadSelectedExercise)
  const [resolved, setResolved] = useState<Record<string, boolean>>(loadResolved)
  const [showHints, setShowHints] = useState(false)
  const selected = exercises.find((exercise) => exercise.id === selectedId) ?? exercises[0]
  const visible = useMemo(() => category === 'Todo' ? exercises : exercises.filter((item) => item.category === category), [category])
  const completed = Object.values(resolved).filter(Boolean).length

  useEffect(() => { localStorage.setItem(resolvedKey, JSON.stringify(resolved)) }, [resolved])
  useEffect(() => { localStorage.setItem(practiceCategoryKey, category) }, [category])
  useEffect(() => { localStorage.setItem(selectedExerciseKey, selectedId) }, [selectedId])
  useEffect(() => { setShowHints(false) }, [selectedId])

  function selectCategory(nextCategory: Category | 'Todo') {
    setCategory(nextCategory)

    // Si el ejercicio actual no pertenece a la nueva categoría, mostramos el primero
    // de esa categoría. Con "Todo" conservamos el ejercicio que ya estabas viendo.
    if (nextCategory !== 'Todo' && selected.category !== nextCategory) {
      const firstExerciseInCategory = exercises.find((exercise) => exercise.category === nextCategory)
      if (firstExerciseInCategory) setSelectedId(firstExerciseInCategory.id)
    }
  }

  return <>
    <header>
      <p className="eyebrow">PRÁCTICA DELIBERADA · FULLSTACK JS/TS</p>
      <h1>Ejercicios</h1>
      <p className="lead">Entiende el problema, define casos límite, escribe tu solución en VS Code y valida su comportamiento.</p>
      <p className="progress">{completed} / {exercises.length} ejercicios resueltos</p>
    </header>
    <section className="filters" aria-label="Filtrar ejercicios">
      {categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => selectCategory(item)} key={item}>{item}</button>)}
    </section>
    <div className="layout">
      <nav className="exercise-nav" aria-label="Ejercicios">
        {visible.map((item) => <button className={`${selected.id === item.id ? 'selected' : ''} ${resolved[item.id] ? 'resolved' : ''} exercise`} onClick={() => setSelectedId(item.id)} key={item.id}>
          <span>{resolved[item.id] ? '✓ RESUELTO · ' : ''}{item.category}</span><strong>{item.title}</strong><small>{item.difficulty} · {item.timebox}</small>
        </button>)}
      </nav>
      <article>
        <div className="meta"><span>{selected.category}</span><span>{selected.difficulty}</span><span>{selected.timebox}</span></div>
        <h2>{selected.title}</h2>
        <p>{selected.prompt}</p>
        <section><h3>Contrato</h3><code>{selected.signature}</code></section>
        <section><h3>Criterios y casos límite</h3><ul>{selected.constraints.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h3>Casos para validar</h3><table><thead><tr><th>Entrada / escenario</th><th>Resultado esperado</th></tr></thead><tbody>{selected.tests.map((test, index) => <tr key={index}><td><code>{test.input}</code></td><td>{test.expected}</td></tr>)}</tbody></table></section>
        <section><h3>Extensiones de entrevista</h3><ul>{selected.variants.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="workspace"><h3>Tu área de trabajo en VS Code</h3>
          <p>Para algoritmos y lógica usa <code>src/practice/console.ts</code> y abre DevTools para ver resultados. Para React modifica <code>src/practice/PracticePreview.tsx</code>; el resultado aparece debajo al guardar.</p>
          {selected.category === 'React + API' && <div className="preview"><h4>Vista previa de tu componente</h4><PracticePreview /></div>}
        </section>
        <button className="hint" onClick={() => setShowHints(!showHints)}>{showHints ? 'Ocultar pistas' : 'Ver pistas graduadas'}</button>
        {showHints && <ol className="hints">{selected.hints.map((hint) => <li key={hint}>{hint}</li>)}</ol>}
        <label className="complete"><input type="checkbox" checked={resolved[selected.id] ?? false} onChange={(event) => setResolved({ ...resolved, [selected.id]: event.target.checked })} /> Marcar como resuelto</label>
      </article>
    </div>
  </>
}

export default function App() {
  // Vite puede recargar la página completa al guardar ciertos archivos.
  // Al iniciar, recuperamos la última sección que el usuario estaba viendo.
  const [page, setPage] = useState<Page>(loadPage)

  // Cada vez que cambia la navegación, guardamos la sección para el próximo reload.
  useEffect(() => { localStorage.setItem(pageKey, page) }, [page])

  return <main>
    <nav className="main-nav" aria-label="Navegación principal">
      <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Inicio</button>
      <button className={page === 'theory' ? 'active' : ''} onClick={() => setPage('theory')}>Teoría</button>
      <button className={page === 'practice' ? 'active' : ''} onClick={() => setPage('practice')}>Ejercicios</button>
    </nav>
    {page === 'home' && <section className="home"><p className="eyebrow">ENTREVISTAS · FULLSTACK JS/TS</p><h1>Interview Lab</h1><p className="lead">Una base de estudio para preparar teoría, razonamiento técnico y ejercicios en vivo sin depender de IA.</p><div className="home-grid"><button onClick={() => setPage('theory')}><strong>Teoría</strong><span>Conceptos, preguntas frecuentes, ampliaciones y referencias por tecnología.</span></button><button onClick={() => setPage('practice')}><strong>Ejercicios prácticos</strong><span>Retos con contrato, validación, variantes y espacio para practicar en VS Code.</span></button></div></section>}
    {page === 'theory' && <TheoryView />}
    {page === 'practice' && <ExerciseView />}
  </main>
}
