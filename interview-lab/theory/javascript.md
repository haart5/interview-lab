# JavaScript: preguntas y respuestas que debes dominar

## Modelo mental esencial

JavaScript tiene un solo hilo de ejecución para código de usuario, un modelo de concurrencia gestionado por el host y una cola de tareas. El motor ejecuta el call stack; el navegador o Node gestiona timers, I/O y red. Una entrevista senior evalúa si puedes conectar este modelo con bugs reales de UI, carreras asíncronas y rendimiento.

## Preguntas frecuentes

### Scope, hoisting y closures

**¿Diferencia entre `var`, `let` y `const`?** `var` tiene scope de función y puede redeclararse; `let`/`const` tienen scope de bloque. Los tres se registran antes de ejecutar, pero `let`/`const` están en temporal dead zone hasta su inicialización. `const` impide reasignar el binding, no mutar un objeto contenido.

**¿Qué es un closure y cuándo es un problema?** Una función conserva acceso a sus bindings léxicos. Es útil para factories, encapsulación y callbacks; se vuelve problema cuando conserva referencias grandes innecesariamente o cuando un callback asíncrono lee estado obsoleto. En React, no se arregla agregando dependencias al azar: se entiende qué render creó la función.

**¿Qué significa que una función sea pura?** Mismo input, mismo output y sin efectos observables. Pureza permite pruebas simples, memoización y reducers predecibles. Un `fetch`, modificar argumento u obtener la hora no es puro.

### `this`, prototipos y clases

**¿Cómo se determina `this`?** En funciones normales depende de la forma de invocación; en arrow functions se captura léxicamente. `bind`, `call` y `apply` controlan la llamada. Las clases son sintaxis sobre prototipos, no una nueva herencia de objetos.

**¿Qué es la cadena de prototipos?** Si una propiedad no existe en el objeto, el motor busca en su prototipo hasta `null`. `class` configura esa relación; los métodos del prototipo se comparten, mientras que campos de instancia pertenecen a cada objeto.

### Asincronía y event loop

**¿Promesa, microtarea y macrotarea?** El código síncrono termina primero. Después se vacía la cola de microtareas (`Promise.then`, continuación de `await`) antes de tomar la siguiente tarea (`setTimeout`, eventos). No basta recitar el orden: explica que una cadena muy larga de microtareas puede retrasar pintado y eventos.

**¿Qué hace `async/await`?** Es sintaxis sobre Promises. Una función `async` devuelve siempre una Promise; `await` suspende esa función, no bloquea el hilo. Maneja errores con `try/catch` donde tengas suficiente contexto para recuperarte o enriquecer el error.

**¿Cómo evitas una race condition de fetch?** No asumas que las respuestas llegan en orden. Cancela con `AbortController` cuando aplique o conserva un identificador y descarta respuestas que ya no correspondan a la intención actual. También modela loading/error/success explícitamente.

### Valores, objetos y colecciones

**¿Igualdad `==`, `===` y `Object.is`?** `==` convierte tipos y por eso suele evitarse. `===` no convierte, pero considera `NaN !== NaN` y `+0 === -0`; `Object.is` considera iguales los `NaN` y distingue esos ceros. React compara dependencias con `Object.is`.

**¿Copia superficial o profunda?** Spread y `Object.assign` copian el primer nivel; referencias anidadas se comparten. Una copia profunda depende del dominio; `JSON` pierde fechas, `undefined`, funciones y referencias circulares. No copies profundo por reflejo: actualiza la rama que cambió.

**¿Cuándo `Map`/`Set`?** `Map` cuando las llaves no son solo strings/symbols o requieres APIs de tamaño/iteración; `Set` para pertenencia única. Para lookup promedio O(1), comunícalo como promedio, no garantía absoluta.

### Iteración, módulos y errores

**`map`, `filter`, `reduce`, `forEach`, `for...of`?** `map` transforma uno a uno, `filter` selecciona, `reduce` acumula una nueva forma y `forEach` solo ejecuta efecto. `for...of` permite `break` y `await` secuencial. No uses `forEach` con callback async esperando que lo espere.

**CommonJS frente a ESM.** ESM tiene imports/exports estáticos y permite análisis/bundling; CommonJS carga dinámicamente mediante `require`. Entiende el entorno que ejecuta tu código y no mezcles sin necesidad.

**¿Cómo diseñas errores?** Distingue error recuperable, error de dominio e inesperado. Conserva causa/contexto útil, no expongas secretos y no silencies una excepción para que la UI "parezca" funcionar.

## Preguntas relámpago

- ¿Por qué `typeof null` es `"object"`? Es una peculiaridad histórica.
- ¿Qué son destructuring y rest/spread? Sintaxis de extracción y expansión; no equivalen a copia profunda.
- ¿Qué son iterables y generators? Protocolos para producir secuencias; generators pausan/reanudan ejecución.
- ¿Diferencia entre debounce y throttle? Debounce espera inactividad; throttle limita frecuencia.
- ¿Qué fuga de memoria puede originar un listener? Un listener que retiene un componente/dato tras dejar de usarse; límpialo.

## Referencias

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [MDN Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
