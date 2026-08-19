# Diseño de sistemas y arquitectura de aplicación

## Marco para responder

Antes de dibujar componentes, aclara usuarios, casos de uso, volumen, latencia, consistencia, seguridad y restricciones. Propón un camino simple que funcione hoy; identifica cuello de botella; escala solo donde existe evidencia. No empieces por microservicios.

## Preguntas frecuentes

**¿Monolito o microservicios?** Un monolito modular reduce despliegue, observabilidad y consistencia distribuida. Microservicios justifican autonomía real de equipos, escalado/ritmo diferentes o límites de dominio claros; agregan red, fallos parciales, datos distribuidos y operación.

**¿Qué es idempotencia?** Repetir una operación produce el mismo efecto final. Es clave en reintentos tras timeouts. Una idempotency key asociada al request permite devolver el resultado original sin duplicar una orden.

**¿Cola o llamada síncrona?** Síncrono cuando el usuario necesita la respuesta ahora y la dependencia es fiable; cola para trabajo diferible, picos, reintentos y desacoplamiento. Una cola exige idempotencia, dead-letter queue, observabilidad y garantía de entrega realista.

**¿Cómo diseñarías observabilidad?** Logs estructurados con request/correlation id, métricas de latencia/error/saturación y tracing distribuido. Mide SLI/SLO que el usuario nota; no solo CPU.

**¿Cache?** Elige datos, llave, TTL, invalidación y comportamiento ante miss/caída. Aclara consistencia permitida. Un cache sin estrategia de invalidación transfiere la complejidad al incidente futuro.

## Frontend architecture

Organiza por feature/dominio y dependencias explícitas, no solo por tipo de archivo. Separa UI presentacional de acceso a datos cuando aporte testabilidad/claridad. Define boundaries de error, loading y permisos. El bundle se controla con medición, code splitting por ruta y carga diferida razonable.
