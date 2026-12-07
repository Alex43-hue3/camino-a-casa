# Verificación funcional — Camino a casa

## Automatizado
La CI ejecuta:
1. Instalación de dependencias.
2. Auditoría de dependencias de producción (bloquea vulnerabilidades altas).
3. ESLint.
4. TypeScript.
5. Compilación de producción.

## Pruebas manuales requeridas antes de aceptar una versión
Estas pruebas no se marcan como realizadas por el hecho de existir esta lista.

### Índice bíblico
- Confirmar que el catálogo enumera exactamente 73 libros.
- Buscar libros por nombre y filtrar Antiguo/Nuevo Testamento.
- Abrir todos los selectores de capítulos.
- Validar los conteos y la convención de numeración contra la edición bíblica que se licencie.
- Verificar que la interfaz no presenta el índice como texto bíblico completo.

### Oraciones y Rosario
- Buscar y abrir cada oración.
- Comprobar que copiar usa el portapapeles cuando el navegador concede permiso.
- Recorrer las tres cuentas iniciales de Ave María una por una.
- Recorrer las diez cuentas de cada una de las cinco decenas una por una.
- Confirmar que el contador alcanza 59 cuentas y que no permite avanzar antes de completar las cuentas de la etapa.
- Cambiar de misterio, reiniciar y reanudar después de recargar el navegador.

### Notas, favoritos y colecciones
- Crear, editar, buscar y eliminar una nota.
- Crear un versículo favorito y moverlo a otra colección.
- Crear, renombrar y eliminar una colección.
- Confirmar que eliminar una colección mueve sus versículos a Favoritos.
- Recargar el navegador y comprobar persistencia local.
- Comprobar comportamiento cuando localStorage está bloqueado o lleno.

### Liturgia
- Comprobar que la fecha corresponde al reloj local del dispositivo.
- No validar lecturas litúrgicas hasta que se conecte una fuente oficial autorizada para México.

### Publicación
- La compilación web no acredita compatibilidad móvil.
- Se requieren pruebas en Android físico, iPhone, tablet y escritorio.
- Se requieren pruebas de accesibilidad, navegación por teclado, lector de pantalla, privacidad y seguridad.
- No aceptar pagos reales hasta probar webhooks firmados, idempotencia, reembolsos e historial con credenciales de producción.
