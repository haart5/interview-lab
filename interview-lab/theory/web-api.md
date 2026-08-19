# HTTP, APIs y seguridad de frontend

## Preguntas fundamentales

**¿GET, POST, PUT, PATCH y DELETE?** GET debe ser seguro (no cambia estado); PUT representa reemplazo idempotente; PATCH modificación parcial cuya idempotencia depende del diseño; POST suele crear/procesar y no es necesariamente idempotente; DELETE se diseña usualmente idempotente. No confundas método con URL: el contrato completo importa.

**¿401 vs 403?** 401 indica que falta autenticación o no es válida; 403 que el principal autenticado no tiene permiso. Responde sin revelar información sensible. 404 puede usarse cuando revelar la existencia del recurso sería un problema de seguridad.

**¿Cómo diseñas errores?** Un formato estable con código de dominio, mensaje seguro, detalles de campo cuando aplique y correlation id. La UI no debe depender de texto humano para tomar decisiones.

**¿Qué es CORS?** Política del navegador para peticiones cross-origin, aplicada por el navegador, no un mecanismo de autenticación. Un preflight OPTIONS verifica permisos antes de solicitudes no simples. El servidor define orígenes, métodos y headers permitidos.

**¿Autenticación vs autorización?** Autenticación identifica; autorización decide qué puede hacer. JWT es un formato de token, no una estrategia completa: considera expiración, rotación, revocación, almacenamiento y ataques XSS/CSRF.

**¿Paginación offset o cursor?** Offset es simple pero puede degradar/duplicar al cambiar el conjunto; cursor suele ser más estable y eficiente para listados grandes con orden determinista. Define metadatos y orden antes de elegir.

**¿Qué cachear?** Respuestas que puedan reutilizarse con reglas explícitas. Entiende `Cache-Control`, validación y que un cache puede quedar obsoleto; invalidación es una decisión de producto. No cachees datos sensibles indiscriminadamente.

## Escenarios Senior

- Endpoint de búsqueda: debounce en cliente, índices en servidor, paginación, cancelación y rate limit.
- Crear pago/orden: idempotency key, respuesta ante timeout y no reintentar ciegamente.
- API pública: versionado, backward compatibility, documentación y límites.
- Subida de archivo: tipo/tamaño, autorización, URL firmada, progreso y limpieza.

## Referencias

- [Métodos HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [Caching HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
- [OPTIONS y preflight](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/OPTIONS)
