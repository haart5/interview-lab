# React: razonamiento, hooks y rendimiento

## Modelo de render

React calcula una UI desde props y state. Cada render tiene una fotografía de valores; las funciones creadas en él también. Un setter programa una actualización, no altera la variable que ya existe dentro del handler. Esta idea explica stale closures, actualizaciones funcionales y dependencias de hooks.

## Preguntas frecuentes

**¿Cuándo usar state, ref y una variable?** State para datos que afectan render; ref para un valor persistente que no dispara render (nodo DOM, id de timer, valor imperativo); variable local para cálculo de ese render. No guardes en state un valor que se puede derivar de props/state existente.

**¿Para qué sirve `useEffect`?** Para sincronizar con sistemas externos: red, suscripción, timer, DOM imperativo o librería. No para transformar datos de props ni para reaccionar a todo cambio por defecto. Su cleanup debe deshacer precisamente su setup y ser correcto ante setup → cleanup → setup en desarrollo.

**¿Cómo eliges dependencias?** Incluye cada valor reactivo usado por la función del Effect. Primero intenta reestructurar: mover un objeto dentro del Effect, usar actualización funcional o separar eventos de sincronización. No uses `useMemo` para silenciar un linter; memoización es optimización, no garantía semántica.

**¿Controlled vs uncontrolled input?** Controlado deriva su valor de state y ofrece validación/formato centralizado; uncontrolled deja el valor en DOM y se lee con ref/form submit. El primero es habitual para flujos ricos; evita cambiar de uno a otro durante la vida del componente.

**¿Qué hacen keys?** Dan identidad a elementos de una lista durante reconciliación. Deben ser estables y únicas entre hermanos; un índice falla si el orden cambia porque puede preservar estado para el ítem equivocado.

**¿Context es state management?** Context distribuye una dependencia; un cambio de valor vuelve a renderizar consumidores. Úsalo para tema, autenticación o configuración relativamente estable. Para estado complejo, frecuente o remoto, evalúa reducer, store o librería de server state.

**¿`useMemo`, `useCallback` y `memo`?** Cachean cálculo, identidad de función y render de componente respectivamente. Mide o identifica un cuello de botella: una referencia nueva siempre puede invalidar la optimización. Primero mantén state local y rendering puro.

**¿Cómo manejar fetch?** Modela estado, fallo y ausencia de datos. Evita actualizar por una respuesta obsoleta; usa cancelación/ignore flag o una abstracción de server-state. Evita duplicar caché remota manualmente en varios componentes.

**¿Qué es lifting state up?** Llevar estado al ancestro común más cercano que lo necesita. No al root por defecto: demasiada elevación aumenta acoplamiento y renders.

## Escenarios que debes ensayar

- Un buscador con debounce, cancelación y estados loading/error/empty.
- Modal accesible: focus, Escape, cierre y portal si es necesario.
- Lista de miles de ítems: perfilado, virtualización y no optimización ciega.
- Formulario multi-paso: datos, validación, navegación y envío idempotente.
- Estado de carrito con reducer, sin mutación ni total duplicado.

## Preguntas relámpago

- ¿Qué produce una re-renderización y qué no?
- ¿Por qué React Strict Mode parece ejecutar Effects dos veces en desarrollo?
- ¿Qué diferencia hay entre render y commit?
- ¿Cómo separar error de red, error de negocio y lista vacía?
- ¿Cuándo `useReducer` supera múltiples `useState`?
- ¿Qué significa hydration mismatch en una app SSR?

## Referencias

- [useEffect](https://react.dev/reference/react/useEffect)
- [useContext](https://react.dev/reference/react/useContext)
- [useMemo](https://react.dev/reference/react/useMemo)
