# TypeScript: preguntas y criterios Senior

## Principio central

TypeScript describe y verifica el programa en compilación; desaparece al emitir JavaScript. Por tanto, un tipo no valida la respuesta de una API ni transforma datos en runtime. Esta distinción es una pregunta muy común.

## Preguntas frecuentes

**¿`any`, `unknown` y `never`?** `any` apaga gran parte de la comprobación y propaga inseguridad. `unknown` acepta un valor pero obliga a validarlo antes de usarlo. `never` representa un resultado imposible, por ejemplo una función que siempre lanza o una rama exhaustiva ya cubierta.

**¿Cómo haces narrowing?** Con `typeof`, `instanceof`, `in`, checks de igualdad y type guards. Para estados finitos, una unión discriminada con un campo literal permite que el compilador conozca exactamente cada rama. No confundas type assertion (`as`) con validación: la assertion solo le dice al compilador que confíe en ti.

**`interface` versus `type`?** Ambos modelan formas de objetos. `interface` permite declaration merging y suele usarse para contratos extensibles; `type` expresa uniones, intersecciones, mapped/conditional types y alias. Elige por capacidad y convención, no por dogma.

**¿Qué resuelven los generics?** Preservan relación entre entrada y salida sin perder información. Un parámetro `T` no es `any`: el cuerpo solo puede asumir lo que la restricción de `T` garantice. Usa constraints para expresar requisitos reales.

**¿Qué son utility types?** Transformaciones como `Partial`, `Required`, `Pick`, `Omit`, `Record`, `Readonly`, `Parameters`, `ReturnType` y `Awaited`. Úsalas para derivar, no para ocultar un modelo de dominio confuso.

**¿Qué significa tipado estructural?** La compatibilidad se decide por la forma, no por un nombre nominal. Dos objetos con propiedades compatibles pueden asignarse. Entiende el riesgo de exceso de propiedades y de variance en callbacks; no necesitas recitar teoría de tipos, sí explicar un bug posible.

**¿Por qué evitar `enum` en algunos equipos?** Emite JavaScript (salvo ciertas configuraciones) y tiene semántica particular; objetos `as const` o uniones literales suelen ser más transparentes. No es prohibición universal: explica la convención del proyecto.

## Patrones que debes poder diseñar

- DTO de entrada como `unknown` → validación runtime → tipo de dominio confiable.
- Resultado explícito: `Success<T> | Failure` en lugar de excepción para errores esperados.
- Acciones de reducer como unión discriminada y chequeo exhaustivo.
- Función genérica que conserva campos, con constraint mínimo necesario.
- Props de componente que modelan variantes válidas e imposibles de combinar.

## Preguntas de seguimiento

- ¿Qué activan `strict`, `strictNullChecks` y `noUncheckedIndexedAccess`?
- ¿Qué diferencia hay entre `type` y valor en runtime?
- ¿Qué significa covariance/contravariance en un callback y por qué importa?
- ¿Qué harías ante una librería sin tipos o tipos incorrectos?
- ¿Cuándo una assertion es aceptable? En un borde validado que TS no puede inferir, con alcance pequeño y comentario si no es obvio.

## Referencias

- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
