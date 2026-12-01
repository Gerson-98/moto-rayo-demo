# Moto Rayo – Control de ventas (demo)

Demo de punto de venta para una tienda de repuestos de motocicleta. Funciona sin internet
(PWA) y guarda todo en el navegador del dispositivo. Todos los datos son ficticios.
Pensada para tablet (1280×800 horizontal y 800×1280 vertical).

## Probarla
1. Servir la carpeta con cualquier servidor estático (ej. `python -m http.server`) y abrir la dirección.
2. Abre directo en el **Mostrador**, sin inicio de sesión, con 32 repuestos con foto, 2 clientes y una caja abierta.
3. Buscar por código/SKU o nombre (Enter agrega el código exacto), o elegir **Moto del cliente** (marca, modelo, año) para ver qué repuestos le quedan.
4. Tocar repuestos → **Guardar cotización** o **Convertir en venta** → elegir pago → **Confirmar venta**.
5. El chip de perfil (arriba a la derecha) cambia entre Don Carlos (administrador) y Luis (cajero). Ahí mismo está el enlace a los créditos de las fotos.

Para volver a empezar: borrar los datos del sitio en el navegador.

## Cambios respecto a la app original
- Sin login ni código de vendedor; cambio de perfil dentro de la app.
- Estilo industrial oscuro con acento amarillo, búsqueda primero y lista densa (existencia, ubicación en bodega, precio).
- Inventario con SKU, ubicación y existencia; la venta descuenta existencia y cancelarla la devuelve.
- Cotizaciones guardadas (viajan en el respaldo) que se convierten en venta.
- Fotos de Unsplash en `img/productos/` (créditos en `creditos.html`), incluidas en la caché del service worker.
- Datos de ejemplo y compatibilidades en `js/demo-datos.js` (subir `VERSION_CATALOGO` para recargar el catálogo).
