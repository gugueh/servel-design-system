# Servel · Motion

29 splashes: colección histórica completa hasta el 24 de noviembre, acelerada de 1,8 s, Acelerado V2 y dos iteraciones de TV. Se conservan Perla, Seda ajustada y Original donde existían.
19 ilustraciones; mail y teléfono ampliados un 60 %. Selfie, Servicio en pausa y Error al cargar mantienen movimiento continuo. Una idea para continuar se reproduce una vez; las demás incluyen una pausa de ocho segundos.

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

## Catálogo completo y Acelerado V2 · Salto y colapso
- Restauradas las seis propuestas históricas en sus tres fondos y la edición suave en los tres fondos: 21 combinaciones históricas.
- Se mantienen la acelerada actual (dos fondos), TV con cierre conjunto (dos fondos) y TV en dos tiempos (dos fondos).
- La nueva V2 aparece primero con Perla y Original. Conserva exactamente el armado y la contracción de la S de la acelerada de 1,8 s, así como el desvanecimiento del fondo hacia la Home.
- El punto anticipa el encuentro con un salto de 6 unidades SVG hacia arriba. Al reunirse con la S, se contrae de manera uniforme en ambos ejes hacia su propio centro, hasta desaparecer a los 1,74 s. El salto, la S y el fondo conservan su movimiento; la transición a la Home sigue completándose a los 1,80 s.
- La V2 no contrae ni deforma la pantalla de fondo. Completa la transición a los 1,80 s y conserva 0,20 s de demostración con la Home visible.
- Todos los splashes usan el reproductor actual, se reproducen una vez y respetan movimiento reducido. La Home de demostración está detrás del SVG y no forma parte de las descargas.
