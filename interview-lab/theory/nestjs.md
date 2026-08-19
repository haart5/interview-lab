# NestJS y backend TypeScript

## Arquitectura que debes explicar

Un controller adapta HTTP a la aplicación: ruta, parámetros, status y respuesta. Un provider/service contiene lógica de caso de uso y dependencias inyectadas. Un module delimita composición y visibilidad. DTO valida/transporta datos de borde; entidad/modelo de persistencia no siempre debe salir como respuesta de API.

## Preguntas frecuentes

**¿Qué es inyección de dependencias?** El framework crea y entrega dependencias declaradas, en vez de instanciarlas dentro de cada clase. Facilita composición, sustitución en pruebas y separación de responsabilidades. No la uses para esconder dependencias excesivas: un constructor con muchas dependencias es señal de diseño a revisar.

**¿Pipes, guards, interceptors y filters?** Pipes transforman/validan inputs; guards deciden si se permite continuar; interceptors envuelven ejecución para logging, mapeo, caché o timing; exception filters traducen errores a respuesta HTTP. Explica el orden y usa el mecanismo apropiado.

**¿Cómo validarías una request?** DTO declarativo, ValidationPipe configurado, whitelist para descartar propiedades no previstas y validación consistente en el borde. Eso no reemplaza reglas de negocio ni validación de integridad en DB.

**¿Cómo manejas auth?** Un guard autentica la request y adjunta identidad; otro mecanismo o guard verifica roles/permiso. La autorización debe aplicarse cerca de cada caso de uso sensible, no solo esconder un botón en frontend.

**¿Cómo manejas configuración?** Variables de entorno validadas al arrancar, secretos fuera del repositorio y configuración inyectada. No uses `process.env` sin validar por toda la app.

**¿Transacciones?** El service define el límite de la operación; los repositories participantes comparten el mismo contexto transaccional. Evita que un servicio hijo abra una transacción independiente por accidente.

## Preguntas de seguimiento

- ¿Cuándo usar scope request/transient y cuál es el costo?
- ¿Cómo diseñarías un módulo de users sin ciclos de importación?
- ¿Cómo registrarías errores sin filtrar PII/tokens?
- ¿Cómo implementarías health checks y graceful shutdown?
- ¿Qué diferencia hay entre una excepción HTTP y un error de dominio?

## Referencias

- [NestJS Controllers](https://docs.nestjs.com/controllers)
- [NestJS Validation](https://docs.nestjs.com/techniques/validation)
- [NestJS Authentication](https://docs.nestjs.com/security/authentication)
