# Servel · Motion

21 splashes completos: entradas V1/V3, salidas A/B/C, fondos Perla/Seda ajustada/Original.
15 ilustraciones, con mail y teléfono ampliados un 60 %. Selfie, Servicio en pausa y Error al cargar mantienen movimiento continuo. Una idea para continuar se reproduce una vez; las demás incluyen una pausa de ocho segundos.

## Kotlin / Flutter
Copiá los HTML que necesites en app/src/main/assets/motion/ (Android) o assets/motion/ (Flutter).
Cada HTML es autónomo: SVG, temporización y reproductor están incluidos. No usa Internet ni un CDN.
ServelMotion.kt y servel_motion.dart contienen los reproductores de ejemplo y sus instrucciones.
Son integraciones mediante WebView local, no Lottie ni vectores animados nativos.
En Flutter agregá webview_flutter con flutter pub add webview_flutter y declará assets/motion/ en pubspec.yaml.
En Kotlin agregá AndroidX WebKit y Compose UI mediante el catálogo de versiones de tu proyecto.

## API del reproductor
window.ServelMotion.play(), pause(), restart(), seek(segundos), setLoop(boolean), setReducedMotion(boolean).
El splash envía "completed" al finalizar la salida (2,94 / 3,10 / 3,36 s según la variante; 3,78 s en la propuesta 04 suavizada; 1,80 s en la propuesta acelerada), para abrir el destino sin esperar el reposo de demostración de la web.
Los splash se reproducen una sola vez. Las ilustraciones repiten según su duración y pausa indicadas en manifest.json.
La preferencia de movimiento reducido muestra la pose estática y permite continuar el flujo.
La pantalla de destino la controla tu app: el HTML del splash termina transparente.
La Home de la web es únicamente una referencia visual, no forma parte del asset descargado.
En Android 12+ este splash de marca se usa dentro de la aplicación, después del splash del sistema.

## Fuentes de integración
https://developer.android.com/develop/ui/views/layout/webapps/load-local-content
https://developer.android.com/develop/ui/views/launch/splash-screen
https://pub.dev/packages/webview_flutter

Validación: reproducción web y compilación del design system. Los ejemplos móviles deben verificarse en el proyecto y dispositivos de destino.

## V4 · Original y mejorada
La propuesta 04 conserva ambas animaciones, cada una con Perla, Seda ajustada y Original.
- Original: splash-v3-c-*.html / .svg, salida a los 3,36 s.
- Mejorada / más suave: splash-v3-c-smooth-*.html / .svg, salida a los 3,78 s.
Ambas incluyen entrada, reposo y salida. La alternativa de repliegue fue retirada.

## Ritmos de las ilustraciones
- Selfie: movimiento continuo y flash cada 6 s. Servicio en pausa: ciclo continuo de 4,2 s.
- Error al cargar: galaxia continua de 16 s dentro del pelo; estrellas con deriva y brillo variable, planeta giratorio. Las líneas, la cabeza y las manos permanecen estáticas.
- Una idea para continuar: una reproducción de 3,6 s. Los tres destellos desaparecen y regresan escalonados; se conserva la pose final. Se puede repetir con Play, sin reinicio automático ni al salir del hover.
- Aviso importante: oscilación más visible del teléfono y énfasis del signo.
- Sin conexión a internet: giro rígido de las piernas desde la cadera, mayor movimiento de pies y estrellas.
- Productos adicionales: gesto y apertura más amplios; zona central de la ropa corregida a gris #DEDFEA, también en el SVG estático del catálogo.
- Activar notificaciones, Salir del registro, En camino y el resto de propuestas conservan sus versiones anteriores.
- En camino gira 12° desde la cadera, sin cambiar la forma de la pierna. Se incluyen cuatro poses SVG: 0°, 4°, 8° y 12°.
Todas las animaciones respetan movimiento reducido. Las descargas HTML incluyen su ritmo; la idea usa playback: once.
Los cambios están en local; su incorporación en Figma sigue pendiente por el límite de la conexión.

## V4 · Trazo continuo y encuentro del punto (acelerado)
- `splash-v3-c-mixed-perla.html` / `.svg` y `splash-v3-c-mixed-original.html` / `.svg`.
- Formación de la S y entrada del punto con los gestos y curvas de «Más suave», comprimidas para completar el armado a los 0,85 s; la salida comienza a los 0,87 s, prácticamente sin reposo.
- La contracción y el encuentro conservan los gestos y curvas de «Más suave», con las fases de salida de «Original» y duraciones un 16 % menores.
- La salida comienza a los 0,87 s; la S se contrae en 0,32 s y el recorrido del punto dura 0,76 s. El fondo se desvanece en 0,40 s.
- `completed` se emite a los 1,80 s. La demostración completa dura 2,00 s, incluidos 0,20 s con el destino visible. La pose estática del catálogo se toma a los 0,86 s, antes de la salida.
- Versiones Original y Más suave conservadas para comparar. Esta combinación está implementada en la web y las descargas; no tiene todavía una variante propia en Figma.

## V4 · Trazo continuo y encuentro del punto (apagado de TV)
- `splash-v3-c-crt-perla` y `splash-v3-c-crt-original`, en SVG y HTML autónomos.
- Conserva el armado acelerado. A los 0,87 s la S, el punto y el fondo comienzan juntos una contracción de 0,70 s con la misma curva; el encuentro y la compresión de pantalla forman un único gesto sobre la Home.
- La contracción horizontal se superpone desde los 1,39 s, mientras la S, el punto y el fondo aún se están cerrando. La línea y el último punto conservan los colores del splash y desaparecen antes de los 1,80 s. La Home de demostración queda visible.
- Duración real: 1,80 s; demostración: 2,00 s. Respeta movimiento reducido y termina transparente.
- Esta versión aparece primero en la biblioteca y en el selector de integración. La acelerada, la original y la suave se conservan para comparar.

La Home de las muestras permanece detrás del splash desde el inicio; el SVG controla su descubrimiento. Los splashes no repiten automáticamente al llegar al destino.
