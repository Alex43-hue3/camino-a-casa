# Camino a casa

Aplicación católica gratuita para web y dispositivos móviles. Las donaciones son voluntarias y no condicionan el acceso a ninguna función.

> Estado honesto: desarrollo activo. Este repositorio todavía no es una versión lista para producción. Los módulos parciales o bloqueados no deben anunciarse como terminados.

## Tecnologías actuales
- Next.js 15 + React 19 + TypeScript para el cliente web existente.
- GitHub Actions para lint, comprobación de tipos y compilación.
- La arquitectura prevista contempla API, MySQL, autenticación y cliente móvil; esos servicios aún no están desplegados.

## Desarrollo local
Requisitos: Node.js 20 o superior y npm.
- Instalar: `npm install`
- Iniciar: `npm run dev`
- Lint: `npm run lint`
- Tipos: `npm run typecheck`
- Compilación: `npm run build`

Abre http://localhost:3000.

## Funciones implementadas en esta etapa
- Índice bíblico: catálogo de 73 libros católicos y selector de capítulos. El texto de la traducción bíblica no está integrado todavía.
- Oraciones: biblioteca inicial de oraciones y búsqueda.
- Santo Rosario: guía de los cuatro grupos de misterios, contador individual de 59 cuentas y avance guardado localmente.
- Mi camino: notas editables y colecciones de versículos guardadas en el navegador.
- Lecturas del día: fecha local dinámica y aviso explícito mientras no exista una fuente litúrgica oficial verificada.
- Diseño web: identidad azul marino, dorado y crema con adaptación responsive inicial.

La persistencia de notas, favoritos y avance del Rosario en esta etapa es local al navegador. No equivale a cuentas, sincronización entre dispositivos ni copias de seguridad.

## Bloqueos para completar y publicar
1. Seleccionar una edición católica íntegra, comprobar los derechos de distribución y registrar su licencia.
2. Configurar una fuente autorizada del leccionario/calendario para México.
3. Contratar o seleccionar audios con derechos para reproducción y descarga.
4. Construir API, base de datos MySQL, autenticación, autorización y sincronización.
5. Construir cliente Android/iOS y panel administrativo.
6. Integrar un proveedor de donaciones, validar webhooks y configurar credenciales reales.
7. Configurar dominio, HTTPS, copias de seguridad, privacidad y despliegue.
8. Probar en navegadores y dispositivos reales.

No se aceptan transacciones reales hasta completar la integración y validación de pagos. No se incorporan textos bíblicos o audios sin licencia comprobada.

## Calidad
Cada cambio debe pasar lint, TypeScript y build. Las funciones con persistencia o integración externa requieren pruebas funcionales adicionales antes de considerarse completas.
