# Bases de datos y SQL para Fullstack

## Preguntas frecuentes

**¿Qué es un índice y su costo?** Estructura para acelerar búsqueda/orden/join a cambio de espacio y costo en escrituras. El índice útil depende de predicates, cardinalidad y orden de consulta. Comprueba con plan de ejecución; no asumas que indexar cada columna mejora todo.

**¿Qué es una transacción?** Unidad de trabajo con propiedades ACID: atomicidad, consistencia, aislamiento y durabilidad. Ejemplo: crear orden, reservar inventario y registrar pago. Diseña qué ocurre si una parte falla y cuánto tiempo queda abierta.

**¿Niveles de aislamiento?** Determinan qué anomalías son visibles entre transacciones: lecturas sucias, no repetibles y phantoms. El motor concreto importa; usa el mínimo aislamiento que preserva la regla de negocio y entiende locks/reintentos.

**¿Normalización o denormalización?** Normalizar reduce duplicación y anomalías; denormalizar puede acelerar lecturas/hacer reporting más simple. Denormaliza conscientemente, con fuente de verdad e estrategia de sincronización.

**¿Offset vs keyset en SQL?** Offset recorre/descarta filas y se vuelve caro a gran escala; keyset usa una llave ordenada/cursor y es estable si el orden es determinista. Diseña un índice compatible con la consulta.

**¿Cómo evitas SQL injection?** Parametriza valores mediante driver/ORM. Un ORM no protege automáticamente si construyes SQL con interpolación. Los nombres de columna/dirección de orden requieren allowlist, no parámetros normales.

## Casos de entrevista

- Diseña tablas de usuarios, equipos, membresías y roles; define PK/FK e índices.
- Explica el problema N+1 desde backend u ORM y cómo medirlo.
- Actualización concurrente de inventario: bloqueo optimista/pesimista, constraint y retry.
- Soft delete: cuándo es útil, cómo filtrar y sus problemas con índices/unique constraints.
- Migraciones: backward compatibility y despliegue expand/contract.

## Preguntas de NoSQL

NoSQL no significa "sin esquema" ni reemplaza SQL universalmente. Pregunta por patrón de lectura, consistencia, cardinalidad, consultas y operaciones atómicas. Embebe si se lee/escribe junto y tiene límite razonable; referencia cuando hay relaciones o crecimiento independiente.
