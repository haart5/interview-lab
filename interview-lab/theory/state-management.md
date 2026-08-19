# Estado: Context, Redux, server state y decisiones

## Clasifica antes de elegir herramienta

**UI local:** modal abierto, filtro temporal, input. Pertenece cerca del componente. **Estado compartido cliente:** sesión, preferencias, wizard multi-página. Puede necesitar Context/reducer/store. **Server state:** datos remotos con caché, revalidación, loading y error; no lo trates como un objeto global manual por defecto. **URL state:** búsqueda, página y filtros que el usuario debe compartir o recargar; vive en la URL.

## Preguntas frecuentes

**¿Context o Redux?** Context evita prop drilling para valores compartidos; no ofrece por sí mismo una arquitectura de transiciones, devtools ni middleware. Redux Toolkit es útil cuando hay estado transversal complejo, trazabilidad de acciones y reglas de negocio compartidas. La respuesta madura empieza por el problema, no por una marca.

**¿Por qué reducers deben ser puros?** Una transición reproducible permite inspeccionar acciones, probarlas y razonar sobre el estado. No hagas fetch, no generes ids aleatorios ni mutaciones dentro del reducer.

**¿Qué es normalización?** Guardar entidades por id y listas de ids reduce duplicación y actualizaciones inconsistentes. No normalices una pantalla pequeña si la complejidad supera el beneficio.

**¿Cuándo selector memoizado?** Cuando una derivación es costosa o se comparte y sus entradas son estables. Un selector que crea nuevos objetos innecesariamente puede causar renders aun si los datos semánticamente no cambiaron.

**¿Qué aporta RTK Query?** Modela endpoints, caché, invalidación y ciclo de vida del request. Para el mismo endpoint+argumento, reutiliza la entrada de caché; el componente consume `data`, `isLoading`, `isFetching`, error y mutaciones sin reimplementar el flujo.

## Preguntas de diseño

- ¿Dónde guardarías token/sesión y qué riesgo XSS/CSRF existe?
- ¿Cómo harías actualización optimista y rollback?
- ¿Qué invalida una lista después de crear/editar/eliminar?
- ¿Cómo evitarías que un filtro local destruya datos de la caché?
- ¿Cómo inspeccionarías una regresión de renders?

## Referencias

- [React Context](https://react.dev/reference/react/useContext)
- [Redux Toolkit Query](https://redux.js.org/tutorials/essentials/part-7-rtk-query-basics)
