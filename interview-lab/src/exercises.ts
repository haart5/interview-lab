export type Category = 'Algoritmos' | 'Lógica' | 'React + API'

export type TestCase = { input: string; expected: string; note?: string }

export type Exercise = {
  id: string
  category: Category
  title: string
  difficulty: 'Fundamentos' | 'Intermedio' | 'Avanzado'
  timebox: string
  prompt: string
  signature: string
  constraints: string[]
  variants: string[]
  tests: TestCase[]
  hints: string[]
  starter: string
}

const coreExercises: Exercise[] = [
  {
    id: 'two-sum-indices', category: 'Algoritmos', title: 'Dos números objetivo', difficulty: 'Fundamentos', timebox: '20 min',
    prompt: 'Implementa una función que reciba una lista de números y un objetivo. Devuelve los índices de los dos elementos distintos cuya suma sea el objetivo. Puedes asumir que existe exactamente un par válido.',
    signature: 'twoSum(numbers: number[], target: number): [number, number]',
    constraints: ['No reutilices el mismo índice.', 'Explica complejidad de tiempo y espacio.', 'Mantén la entrada sin mutaciones.'],
    variants: ['¿Qué cambia si hay varios pares válidos?', '¿Y si debes devolver los valores, no los índices?', '¿Y si el arreglo llega ordenado y debes usar espacio O(1)?'],
    tests: [{ input: 'numbers = [2, 7, 11, 15]; target = 9', expected: '[0, 1]' }, { input: 'numbers = [3, 2, 4]; target = 6', expected: '[1, 2]' }],
    hints: ['Antes de codificar, compara el enfoque de dos bucles contra una estructura de consulta rápida.', 'Decide qué información necesitas guardar al recorrer el arreglo.'],
    starter: '// Implementa twoSum aquí.\n// Exporta o deja accesible la función para probarla.\n'
  },
  {
    id: 'valid-brackets', category: 'Algoritmos', title: 'Paréntesis balanceados', difficulty: 'Fundamentos', timebox: '20 min',
    prompt: 'Recibe una cadena formada por (), [] y {}. Devuelve true únicamente si cada apertura se cierra con el mismo tipo y en el orden correcto.',
    signature: 'isBalanced(value: string): boolean',
    constraints: ['Una cadena vacía es válida.', 'No asumas que la longitud es par.', 'Describe qué estructura de datos modela mejor el último símbolo abierto.'],
    variants: ['¿Cómo ignorar caracteres que no sean brackets?', '¿Cómo devolver la posición exacta del primer error?', '¿Cómo validar etiquetas HTML simplificadas?'],
    tests: [{ input: 'value = "([]{})"', expected: 'true' }, { input: 'value = "([)]"', expected: 'false' }, { input: 'value = "(("', expected: 'false' }],
    hints: ['Piensa en el orden LIFO.', 'Define el mapeo entre aperturas y cierres antes del ciclo.'], starter: '// Implementa isBalanced aquí.\n'
  },
  {
    id: 'group-by-status', category: 'Lógica', title: 'Agrupar órdenes por estado', difficulty: 'Intermedio', timebox: '25 min',
    prompt: 'Transforma una lista de órdenes en un objeto cuyas llaves sean los estados y cuyos valores sean listas de órdenes. Conserva el orden relativo dentro de cada grupo.',
    signature: 'groupByStatus(orders: Order[]): Record<string, Order[]>',
    constraints: ['Una orden tiene id, status y total.', 'No mutar el arreglo original.', 'Considera una lista vacía y estados no previstos.'],
    variants: ['¿Cómo producir además el total monetario por estado?', '¿Qué harías si status puede ser null?', '¿Cómo harías la agrupación genérica por cualquier propiedad?'],
    tests: [{ input: 'orders = [{id:"a",status:"new"},{id:"b",status:"paid"},{id:"c",status:"new"}]', expected: '{ new: [a, c], paid: [b] }' }, { input: 'orders = []', expected: '{}' }],
    hints: ['Define primero la forma exacta del acumulador.', 'No necesitas ordenar para resolverlo.'], starter: '// Declara el tipo Order y luego implementa groupByStatus.\n'
  },
  {
    id: 'retry-policy', category: 'Lógica', title: 'Política de reintentos', difficulty: 'Intermedio', timebox: '30 min',
    prompt: 'Dado un código HTTP y el número de intentos previos, determina si una petición debe reintentarse. Los errores 5xx son reintentables hasta 3 intentos; 429 hasta 2; los demás no.',
    signature: 'shouldRetry(status: number, previousAttempts: number): boolean',
    constraints: ['previousAttempts inicia en 0.', 'No llames la red: solo crea la decisión pura.', 'Explica qué casos de negocio podrían cambiar esta política.'],
    variants: ['¿Cómo agregar espera exponencial con límite máximo?', '¿Qué errores nunca reintentarías?', '¿Cómo evitar reintentar una operación no idempotente?'],
    tests: [{ input: 'status = 500; previousAttempts = 2', expected: 'true' }, { input: 'status = 500; previousAttempts = 3', expected: 'false' }, { input: 'status = 429; previousAttempts = 2', expected: 'false' }],
    hints: ['Convierte las reglas en una tabla mental antes de condicionales.', 'Aclara si el límite cuenta intentos previos o totales.'], starter: '// Implementa shouldRetry aquí.\n'
  },
  {
    id: 'searchable-users', category: 'React + API', title: 'Buscador de usuarios', difficulty: 'Intermedio', timebox: '45 min',
    prompt: 'Construye un componente React con un input de búsqueda. Debe solicitar usuarios a una API cuando el término tenga 3+ caracteres, mostrar carga, resultados vacíos y errores. Evita una solicitud por cada pulsación.',
    signature: 'UserSearch(): JSX.Element',
    constraints: ['Usa un estado controlado para el input.', 'Cancela o ignora respuestas obsoletas.', 'No hagas fetch si el término tiene menos de 3 caracteres.', 'Maneja cleanup de efectos.'],
    variants: ['¿Cómo destacar la parte coincidente del nombre?', '¿Cómo paginar o implementar scroll infinito?', '¿Cómo cachear por término y evitar solicitudes repetidas?', '¿Cómo lo harías accesible para teclado y lector de pantalla?'],
    tests: [{ input: 'term = "an"', expected: 'No se realiza solicitud; se muestra indicación de mínimo 3 caracteres.' }, { input: 'term = "ana"; API responde []', expected: 'Estado vacío visible.' }, { input: 'term = "ana"; API falla', expected: 'Mensaje de error visible y la app no se rompe.' }],
    hints: ['Separa el valor inmediato del input del valor con debounce.', 'Piensa qué ocurre si una respuesta vieja termina después de una nueva.'], starter: 'import { useEffect, useState } from "react"\n\nexport function UserSearch() {\n  // Diseña estados y efecto.\n  return null\n}\n'
  },
  {
    id: 'cart-state', category: 'React + API', title: 'Carrito con reducer', difficulty: 'Avanzado', timebox: '50 min',
    prompt: 'Modela un carrito con useReducer: agregar producto, incrementar, decrementar y eliminar. El total debe derivarse del estado; no guardarlo como estado independiente.',
    signature: 'cartReducer(state: CartItem[], action: CartAction): CartItem[]',
    constraints: ['No mutar objetos ni arreglos existentes.', 'Cantidad mínima: 1; al decrementar desde 1, elimina el producto.', 'Un producto repetido incrementa cantidad.', 'Tipa acciones discriminadas en TypeScript.'],
    variants: ['¿Cómo persistir el carrito en localStorage?', '¿Cómo aplicar cupones sin duplicar la fuente de verdad?', '¿Cómo sincronizarlo con una API optimistamente?'],
    tests: [{ input: 'ADD product {id:"p1", price:10}', expected: 'Un ítem p1 con cantidad 1.' }, { input: 'ADD p1 de nuevo', expected: 'p1 con cantidad 2.' }, { input: 'DECREMENT p1 con cantidad 1', expected: 'p1 deja de existir.' }],
    hints: ['Escribe las formas de Action antes del reducer.', 'Identifica qué operación de arreglo corresponde a cada transición.'], starter: 'type CartItem = { id: string; price: number; quantity: number }\n// Define CartAction y cartReducer.\n'
  }
]

type ExerciseSeed = Pick<Exercise, 'id' | 'category' | 'title' | 'difficulty' | 'timebox' | 'prompt' | 'signature'> & { test: TestCase; variant: string; hint: string }

const seeds: ExerciseSeed[] = [
  { id: 'reverse-string', category: 'Algoritmos', title: 'Invertir una cadena', difficulty: 'Fundamentos', timebox: '10 min', prompt: 'Devuelve los caracteres de una cadena en orden inverso sin modificar el valor original.', signature: 'reverse(value: string): string', test: { input: 'value = "hola"', expected: '"aloh"' }, variant: '¿Cómo preservar correctamente emojis y caracteres Unicode compuestos?', hint: 'Define qué unidad vas a recorrer: índice, carácter o grapheme.' },
  { id: 'palindrome', category: 'Algoritmos', title: 'Palíndromo normalizado', difficulty: 'Fundamentos', timebox: '15 min', prompt: 'Determina si una frase es palíndromo al ignorar mayúsculas, espacios y puntuación.', signature: 'isPalindrome(value: string): boolean', test: { input: 'value = "Anita lava la tina"', expected: 'true' }, variant: '¿Y si debe ignorar acentos?', hint: 'Separa normalización de comparación.' },
  { id: 'first-unique', category: 'Algoritmos', title: 'Primer carácter único', difficulty: 'Fundamentos', timebox: '20 min', prompt: 'Devuelve el índice del primer carácter que aparece una sola vez; devuelve -1 si no existe.', signature: 'firstUnique(value: string): number', test: { input: 'value = "swiss"', expected: '1' }, variant: '¿Cómo resolverlo para un stream que llega por partes?', hint: 'Necesitas frecuencia y luego preservar el orden.' },
  { id: 'merge-intervals', category: 'Algoritmos', title: 'Fusionar intervalos', difficulty: 'Intermedio', timebox: '30 min', prompt: 'Recibe intervalos [inicio, fin] y fusiona los que se solapan o tocan.', signature: 'merge(intervals: Array<[number, number]>): Array<[number, number]>', test: { input: '[[1,3],[2,6],[8,10]]', expected: '[[1,6],[8,10]]' }, variant: '¿Cómo devolver también qué intervalos originaron cada fusión?', hint: 'Decide el orden de recorrido antes de comparar.' },
  { id: 'binary-search', category: 'Algoritmos', title: 'Búsqueda binaria', difficulty: 'Intermedio', timebox: '20 min', prompt: 'Encuentra el índice de un objetivo en un arreglo ascendente sin duplicados; -1 si no existe.', signature: 'binarySearch(values: number[], target: number): number', test: { input: 'values = [1,3,5,8]; target = 5', expected: '2' }, variant: '¿Cómo devolver la primera ocurrencia si hay duplicados?', hint: 'Escribe y comprueba el invariante de los límites.' },
  { id: 'flatten-array', category: 'Algoritmos', title: 'Aplanar arreglo anidado', difficulty: 'Intermedio', timebox: '25 min', prompt: 'Aplana una estructura de números y arreglos anidados conservando el orden.', signature: 'flatten(values: NestedNumber[]): number[]', test: { input: '[1,[2,[3]],4]', expected: '[1,2,3,4]' }, variant: '¿Cómo limitar la profundidad máxima?', hint: 'Compara una solución recursiva y una pila explícita.' },
  { id: 'anagrams', category: 'Algoritmos', title: 'Agrupar anagramas', difficulty: 'Intermedio', timebox: '25 min', prompt: 'Agrupa palabras que contienen las mismas letras, sin distinguir mayúsculas.', signature: 'groupAnagrams(words: string[]): string[][]', test: { input: '["roma","amor","sol"]', expected: 'Un grupo [roma, amor] y otro [sol].' }, variant: '¿Cómo reducirías costo para palabras muy largas?', hint: 'Construye una llave canónica por palabra.' },
  { id: 'rate-limiter', category: 'Algoritmos', title: 'Ventana de rate limit', difficulty: 'Avanzado', timebox: '40 min', prompt: 'Dada una secuencia ascendente de timestamps, determina si una nueva petición cabe en un límite de N solicitudes por ventana.', signature: 'canProceed(timestamps: number[], now: number, limit: number, windowMs: number): boolean', test: { input: 'timestamps=[100,200,900]; now=1000; limit=3; windowMs=1000', expected: 'false si el borde de ventana es inclusivo; documenta tu criterio.' }, variant: '¿Cómo modelarías sliding window eficiente para alto volumen?', hint: 'Define con precisión qué timestamps siguen activos.' },
  { id: 'deduplicate-events', category: 'Lógica', title: 'Deduplicar eventos', difficulty: 'Fundamentos', timebox: '20 min', prompt: 'Conserva el primer evento de cada id y elimina duplicados sin cambiar el orden de los primeros.', signature: 'deduplicate<T extends { id: string }>(events: T[]): T[]', test: { input: '[{id:"a"},{id:"b"},{id:"a"}]', expected: '[{id:"a"},{id:"b"}]' }, variant: '¿Y si debes conservar el último evento?', hint: 'Decide qué conjunto de ids necesitas recordar.' },
  { id: 'format-duration', category: 'Lógica', title: 'Formatear duración', difficulty: 'Fundamentos', timebox: '20 min', prompt: 'Convierte segundos enteros no negativos a texto HH:MM:SS con ceros a la izquierda.', signature: 'formatDuration(seconds: number): string', test: { input: '3661', expected: '"01:01:01"' }, variant: '¿Cómo mostrar días y pluralización?', hint: 'Descompón con división entera y residuo.' },
  { id: 'sort-products', category: 'Lógica', title: 'Orden de productos', difficulty: 'Intermedio', timebox: '25 min', prompt: 'Ordena productos disponibles primero, luego por precio ascendente y finalmente nombre alfabético, sin mutar la lista recibida.', signature: 'sortProducts(products: Product[]): Product[]', test: { input: 'Productos con disponibilidad y precio mezclados.', expected: 'Disponibles, luego precio, luego nombre.' }, variant: '¿Cómo manejarías locale y precio faltante?', hint: 'Define comparadores por prioridad y prueba empates.' },
  { id: 'permission-matrix', category: 'Lógica', title: 'Resolver permisos', difficulty: 'Intermedio', timebox: '30 min', prompt: 'Determina si un usuario puede ejecutar una acción considerando rol, propietario del recurso y estado bloqueado.', signature: 'can(user: User, action: Action, resource: Resource): boolean', test: { input: 'Usuario editor, recurso propio, acción edit, no bloqueado', expected: 'true' }, variant: '¿Cómo pasar de roles a permisos declarativos?', hint: 'Escribe una tabla de decisión antes de condicionales.' },
  { id: 'inventory-reservation', category: 'Lógica', title: 'Reserva de inventario', difficulty: 'Avanzado', timebox: '35 min', prompt: 'Aplica una reserva si hay stock suficiente; el resultado debe incluir nuevo stock y motivo si fue rechazada.', signature: 'reserve(stock: number, requested: number): ReservationResult', test: { input: 'stock=4; requested=5', expected: 'Rechazo con stock sin cambio.' }, variant: '¿Qué cambia con múltiples solicitudes concurrentes?', hint: 'Modela resultados exitosos y fallidos explícitamente.' },
  { id: 'parse-query', category: 'Lógica', title: 'Parsear parámetros de búsqueda', difficulty: 'Intermedio', timebox: '25 min', prompt: 'Convierte parámetros URL de page, limit, sort y q a un objeto seguro con defaults y errores de validación.', signature: 'parseSearch(params: URLSearchParams): SearchResult', test: { input: '?page=-1&limit=500', expected: 'Defaults o errores según contrato documentado.' }, variant: '¿Cómo representar filtros repetidos?', hint: 'Define límites y el contrato antes de convertir strings.' },
  { id: 'todo-crud', category: 'React + API', title: 'Lista de tareas CRUD', difficulty: 'Fundamentos', timebox: '45 min', prompt: 'Crea una lista de tareas: cargar, agregar, alternar completada y eliminar. Muestra loading, error y estado vacío.', signature: 'TodoList(): JSX.Element', test: { input: 'API responde lista vacía', expected: 'Mensaje vacío, no una pantalla rota.' }, variant: '¿Cómo harías actualización optimista con rollback?', hint: 'Separa acciones del usuario y sincronización remota.' },
  { id: 'pagination', category: 'React + API', title: 'Lista paginada', difficulty: 'Intermedio', timebox: '45 min', prompt: 'Renderiza una lista que consulta página y tamaño, muestra loading y no permite navegar más allá de los límites indicados por API.', signature: 'PaginatedList(): JSX.Element', test: { input: 'API indica hasNext=false en página 3', expected: 'Botón siguiente deshabilitado.' }, variant: '¿Cómo preservarías filtros en la URL?', hint: 'El estado de página debe corresponder a la respuesta vigente.' },
  { id: 'form-validation', category: 'React + API', title: 'Formulario con validación', difficulty: 'Intermedio', timebox: '45 min', prompt: 'Construye un formulario de perfil con validación al blur y submit. No envíes si hay errores; muestra errores accesibles junto a cada campo.', signature: 'ProfileForm(): JSX.Element', test: { input: 'email inválido y submit', expected: 'No hay request; error asociado al campo.' }, variant: '¿Cómo manejar errores de validación provenientes de backend?', hint: 'Distingue valor, touched, error local y error remoto.' },
  { id: 'modal-focus', category: 'React + API', title: 'Modal accesible', difficulty: 'Intermedio', timebox: '35 min', prompt: 'Implementa un modal que abra/cierre por botón, Escape y overlay; mueve foco al abrir y lo devuelve al cerrar.', signature: 'ConfirmModal(): JSX.Element', test: { input: 'Abrir y presionar Escape', expected: 'Modal cerrado y foco restaurado.' }, variant: '¿Cómo atrapar Tab dentro del modal?', hint: 'Lista los efectos imperativos que tendrás que limpiar.' },
  { id: 'custom-use-fetch', category: 'React + API', title: 'Hook de recurso remoto', difficulty: 'Avanzado', timebox: '50 min', prompt: 'Diseña un hook que reciba una clave y función de carga, exponga data/loading/error/refetch y evite actualizar estado tras desmontaje.', signature: 'useResource<T>(key: string, loader: () => Promise<T>)', test: { input: 'Loader falla', expected: 'error disponible y loading false.' }, variant: '¿Cómo añadir cache por key e invalidación?', hint: 'Define estados y ownership de la solicitud.' },
  { id: 'optimistic-like', category: 'React + API', title: 'Like optimista', difficulty: 'Avanzado', timebox: '35 min', prompt: 'Cambia contador y estado liked inmediatamente; si la API falla, restaura la versión anterior e informa el error.', signature: 'LikeButton({ post }: Props): JSX.Element', test: { input: 'API rechaza el cambio', expected: 'UI vuelve al estado anterior.' }, variant: '¿Cómo prevenir clicks duplicados durante la request?', hint: 'Guarda la información mínima para rollback.' },
  { id: 'product-filter', category: 'React + API', title: 'Filtro, orden y URL', difficulty: 'Avanzado', timebox: '55 min', prompt: 'Crea catálogo con texto, categoría y orden. Los filtros deben ser reproducibles al copiar URL y los resultados derivados no deben duplicarse en state.', signature: 'ProductCatalog(): JSX.Element', test: { input: 'Recargar URL con filtros', expected: 'Misma selección y lista filtrada.' }, variant: '¿Cómo diferir una búsqueda costosa sin bloquear typing?', hint: 'Clasifica qué estado pertenece a URL y cuál es derivado.' },
  { id: 'websocket-chat', category: 'React + API', title: 'Suscripción de chat', difficulty: 'Avanzado', timebox: '60 min', prompt: 'Conecta a un canal por roomId, agrega mensajes entrantes y desconecta correctamente al cambiar de sala o desmontar.', signature: 'ChatRoom({ roomId }: Props): JSX.Element', test: { input: 'Cambiar roomId', expected: 'Conexión anterior cerrada antes de abrir la nueva.' }, variant: '¿Cómo reconectar con backoff y evitar mensajes duplicados?', hint: 'El cleanup debe reflejar exactamente el setup.' }
]

const additionalExercises: Exercise[] = seeds.map((seed) => ({ ...seed, constraints: ['Aclara entradas, salida y caso vacío antes de escribir código.', 'No mutar los datos recibidos salvo que el contrato lo permita.', 'Explica complejidad y un caso límite en voz alta.'], variants: [seed.variant, '¿Qué prueba adicional demostraría que tu solución es robusta?'], tests: [seed.test], hints: [seed.hint, 'Recorre manualmente un ejemplo pequeño antes de codificar.'], starter: '// Implementa tu solución en tu propio VS Code.\n// Consulta el contrato y valida los casos de arriba.\n' }))

export const exercises: Exercise[] = [...coreExercises, ...additionalExercises]
