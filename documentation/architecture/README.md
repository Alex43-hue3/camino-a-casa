# Arquitectura inicial — Camino a casa

## Objetivo

Construir una aplicación católica gratuita, accesible y multiplataforma. Las donaciones son voluntarias y nunca condicionan el acceso a las funciones.

## Estructura prevista

- `src/app`: aplicación web y rutas de interfaz.
- `src/components`: componentes reutilizables.
- `src/lib`: utilidades y configuración compartida.
- `src/services`: comunicación con servicios y API.
- `backend/api`: API central para web y Android.
- `database`: esquema, migraciones y datos iniciales de MySQL.
- `apps/android`: cliente Android.
- `apps/admin`: panel administrativo.
- `content`: metadatos y contenidos con derechos de uso verificados.
- `documentation`: arquitectura, decisiones, instalación y pruebas.

La estructura se ampliará por etapas, evitando duplicar lógica entre clientes.

## Decisiones técnicas iniciales

- Web: Next.js, React y TypeScript.
- Aplicación Android: React Native con Expo (fase posterior).
- API central: Node.js/TypeScript (fase posterior).
- Base de datos de producción: MySQL.
- Repositorio: GitHub.
- Despliegue final: servidor propio, con configuración segura.

## Reglas de calidad

1. No publicar secretos, contraseñas, tokens ni archivos `.env`.
2. Toda función debe tener estados de carga, vacío y error cuando corresponda.
3. Los cambios de base de datos deben tener migraciones.
4. Las funciones críticas deben tener pruebas automatizadas.
5. No declarar una versión lista sin instalación limpia, comprobación de tipos, lint, compilación y pruebas funcionales.
6. No incorporar textos bíblicos, audios, imágenes ni recursos de terceros sin verificar los derechos de uso de la edición o archivo exacto.

## Pendientes que bloquean la publicación completa

- Seleccionar y documentar la traducción bíblica y sus permisos de distribución.
- Confirmar proveedor de audio y derechos de reproducción/descarga.
- Confirmar proveedor de pagos para donaciones voluntarias y su configuración legal.
- Definir dominio, servidor, copias de seguridad y política de privacidad.
- Realizar pruebas en dispositivos Android reales y en el servidor de producción.

## Estado

Esta primera entrega establece el esqueleto visual y la configuración inicial de la web. No representa todavía una aplicación completa ni una versión lista para producción.
