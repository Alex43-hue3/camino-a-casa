# Arquitectura y decisiones — Camino a casa

## Principios
- Aplicación gratuita; las donaciones son voluntarias y nunca desbloquean funciones.
- El texto bíblico, las lecturas litúrgicas, audios e imágenes deben tener fuente y derechos de uso verificados.
- Ninguna pantalla debe presentar contenido incompleto o ficticio como real.
- Los datos personales deben estar aislados por usuario en el backend.
- Una función no se considera completa por existir su interfaz: requiere integración y pruebas.

## Estado del repositorio
La aplicación existente es Next.js 15 + React 19 + TypeScript. La base inicial no incluía API, base de datos ni aplicación móvil. Para evitar una migración destructiva, se mantiene la web actual mientras se desarrollan contratos y servicios compartidos. La arquitectura final deberá consolidarse en un monorepo cuando API y móvil se incorporen.

## Arquitectura objetivo (no desplegada todavía)
- `apps/web`: cliente web Next.js.
- `apps/mobile`: cliente iOS/Android con React Native + Expo.
- `apps/admin`: panel Next.js independiente, protegido por RBAC.
- `apps/api`: API TypeScript (NestJS recomendado) para autenticación, contenido, usuarios, progreso y pagos.
- `packages/domain`: tipos, validaciones y reglas de negocio compartidas.
- `database`: esquema Prisma y migraciones MySQL.
- Almacenamiento local móvil: SQLite/archivos para lectura offline y cola de sincronización.
- Producción: servidor propio detrás de HTTPS, proxy inverso, backups y monitorización.

## Módulos y estado real
| Módulo | Estado | Alcance actual |
|---|---|---|
| Inicio | Parcial | Página visual; no consume perfil ni progreso real. |
| Catálogo bíblico | Parcial | Índice de 73 libros y capítulos; no incluye texto bíblico. |
| Lector, búsqueda y resaltado | Bloqueado | Requiere traducción completa con licencia y modelo de versículos. |
| Audio bíblico | Bloqueado | Requiere archivos/proveedor autorizados y reproductor nativo. |
| Liturgia diaria | Parcial | Fecha local dinámica; sin leccionario oficial conectado. |
| Oraciones | Parcial | Biblioteca inicial, búsqueda y copia local. |
| Rosario | Parcial | Misterios, guía paso a paso, contador individual de 59 cuentas y avance en localStorage; falta audio y pruebas de dispositivo. |
| Notas y favoritos | Parcial | CRUD y colecciones en localStorage; sin cuenta ni sincronización. |
| Planes de lectura | Pendiente | Sin motor de planes ni progreso real. |
| Estudios bíblicos | Pendiente | Sin corpus editorial validado. |
| Mi camino/progreso | Parcial | Notas y colecciones; estadísticas aún no calculadas. |
| Offline | No disponible | No hay descarga de Biblia/audio. |
| Perfil y autenticación | Pendiente | No hay API ni cuentas. |
| Donaciones | Pendiente | No hay proveedor ni aceptación de pagos. |
| Panel administrativo | Pendiente | No existe todavía. |
| Android/iOS | Pendiente | No existe todavía proyecto Expo ni paquete instalable. |

## Datos y contenido
### Biblia
El índice católico enumera 73 libros y capítulos. La numeración puede variar en algunas ediciones, especialmente Ester y Daniel; al seleccionar una edición se debe fijar una convención y mapear sus versículos. Antes de importar: identificar titular y edición exacta; obtener licencia escrita para reproducción, almacenamiento, búsqueda y distribución web/móvil; conservar atribución y restricciones; validar libros, capítulos, versículos y referencias. No se deben poblar fragmentos sin permiso.

### Liturgia
Se necesita calendario litúrgico y lecturas oficiales aplicables a México, incluyendo solemnidades, fiestas, memorias, ciclos y celebraciones locales. Cada registro debe almacenar fecha, calendario, ciclo, celebración, color, referencias y fuente. No se deben generar lecturas aleatorias ni reutilizar textos de otra fecha.

### Audio y recursos
Cada archivo requiere procedencia, titular, licencia, atribución, permiso de descarga y territorios/plataformas autorizados.

## Seguridad objetivo
- Autenticación con sesiones/tokens de vida corta y rotación segura.
- Hash de contraseñas con algoritmo moderno (Argon2id recomendado).
- RBAC para panel y endpoints administrativos.
- Autorización a nivel de recurso: ningún usuario puede leer/escribir datos de otro.
- Validación de entrada, rate limiting, protección CSRF cuando aplique y cabeceras seguras.
- Secretos sólo en variables del entorno/gestor de secretos; nunca en Git.
- Webhooks de pago firmados e idempotentes.
- Auditoría administrativa y backups cifrados con restauración probada.

## Calidad y salida a producción
La CI actual ejecuta instalación, lint, comprobación de tipos y build. Eso no sustituye pruebas de API, seguridad, persistencia, accesibilidad, offline ni dispositivos reales. La publicación requiere migraciones reproducibles, aislamiento de datos, pruebas E2E, verificación de licencias y privacidad, pruebas Android/iPhone, dominio, HTTPS y monitorización.

## Decisiones pendientes
No se ha fijado una traducción bíblica, proveedor litúrgico, proveedor de audio, pasarela de donaciones, dominio ni servidor de producción. No hay archivo de entorno definitivo hasta construir los adaptadores correspondientes.
