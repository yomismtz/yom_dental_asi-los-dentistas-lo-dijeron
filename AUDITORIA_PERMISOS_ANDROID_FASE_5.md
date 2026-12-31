# Auditoría de permisos y funciones Android — Fase 5

**Proyecto:** Así los dentistas lo dijeron  
**Rama auditada:** `feature/android-concurso-integral-2027`  
**Alcance:** Manifest, MainActivity, puentes JavaScript de WebView y módulos de aula offline.  
**Tipo de revisión:** Inspección estática del código. No equivale a pruebas en dispositivos físicos.

## 1. Resumen ejecutivo

La aplicación conserva permisos y solicitudes de permisos para micrófono, Bluetooth y dispositivos Wi-Fi cercanos. Sin embargo, la implementación Android inspeccionada no demuestra que Bluetooth ni Wi-Fi Direct estén implementados. El puente `AndroidConnectivity` solo solicita permisos; no descubre dispositivos, establece conexiones ni inicia una red. Los módulos web de aula offline esperan además un objeto JavaScript `Android` con métodos de servidor, estado y control remoto que no está registrado en `MainActivity`.

**Hallazgo principal:** el modo aula offline/QR y el control remoto no deben considerarse funcionales en Android nativo hasta implementar y probar el servicio/puente que esperan los módulos web. La presencia de permisos no demuestra que exista conectividad.

## 2. Matriz de permisos

| Permiso | Declarado | Uso observado | Evaluación |
|---|---:|---|---|
| `RECORD_AUDIO` | Sí | `AndroidVoice.start()` solicita permiso en tiempo de ejecución y lanza `RecognizerIntent.ACTION_RECOGNIZE_SPEECH`. | Justificado para reconocimiento de voz. El reconocimiento puede depender del servicio del sistema y de la disponibilidad de red del dispositivo. |
| `BLUETOOTH_SCAN` | Sí | Solo comprobación/solicitud en `AndroidConnectivity`; no se encontró escaneo Bluetooth nativo. | No justificar su solicitud hasta implementar escaneo real. |
| `BLUETOOTH_CONNECT` | Sí | Solo comprobación/solicitud; no se encontró conexión Bluetooth nativa. | No justificar su solicitud hasta implementar conexión real. |
| `BLUETOOTH_ADVERTISE` | Sí | Solo comprobación/solicitud; no se encontró publicidad BLE. | Excesivo/no justificado por el código observado. |
| `NEARBY_WIFI_DEVICES` | Sí | Solo comprobación/solicitud; no se encontró uso de Wi-Fi Direct ni API Wi-Fi P2P. | No justificar su solicitud hasta implementar una función compatible. |
| `ACCESS_WIFI_STATE` | Sí | No se encontró lectura nativa del estado Wi-Fi. | Sin uso observado. |
| `CHANGE_WIFI_STATE` | Sí | No se encontró modificación nativa del estado Wi-Fi. | Sin uso observado. |
| `INTERNET` | Sí | La app abre fuentes/enlaces HTTPS externos mediante navegador; no se observó cliente de red nativo en MainActivity. | Puede ser necesario para navegación/servicios web externos; no demuestra que el aula local esté implementada. |

## 3. Compatibilidad por versión

- `minSdk 23` y `targetSdk 36`.
- Android 6–11 (API 23–30): el código no declara los permisos Bluetooth heredados `BLUETOOTH` y `BLUETOOTH_ADMIN` con límite `maxSdkVersion=30`. Si se incorpora BLE en esas versiones, será necesario definir el conjunto correcto de permisos y su flujo de autorización.
- Android 12+ (API 31+): el código solicita SCAN, CONNECT y ADVERTISE juntos. Debe solicitarse únicamente el permiso asociado a la operación realmente ejecutada; ADVERTISE no debe pedirse si el teléfono no anuncia servicios.
- Android 13+ (API 33+): se solicita NEARBY_WIFI_DEVICES, pero no se encontró una operación Wi-Fi P2P que lo requiera. El uso de sockets sobre una red Wi-Fi ya conectada no equivale por sí mismo a Wi-Fi Direct.
- El atributo `neverForLocation` está declarado en SCAN y NEARBY_WIFI_DEVICES. Debe conservarse solo si el diseño real no deriva ubicación física a partir de esos datos.

## 4. Micrófono, voz y narración

- El micrófono se solicita al iniciar reconocimiento, no al abrir la aplicación.
- La denegación se maneja notificando un resultado de voz fallido.
- El reconocimiento se realiza mediante una actividad del sistema; no se observó captura continua ni servicio de micrófono en segundo plano.
- La narración TTS usa `TextToSpeech` del sistema y libera el motor en `onDestroy()`.
- El WebView no configura `WebChromeClient.onPermissionRequest`; no hay autorización WebRTC/getUserMedia observada. El flujo de voz actual es el puente nativo `AndroidVoice` más `RecognizerIntent`, no captura de micrófono desde JavaScript.

## 5. Hallazgos prioritarios

### F5-01 — Aula offline/QR sin puente Android correspondiente (alto)

Los módulos `offline-remote.js` y `offline-tools.js` consultan `window.Android` para métodos como `getClassroomBaseUrl`, `updateRemoteState`, `armRemoteBuzz`, `tryLocalBuzz` y `getTeacherPin`. `MainActivity` registra únicamente `AndroidNarrator`, `AndroidVoice`, `AndroidConnectivity` y `AndroidAssets`. No registra un objeto `Android` ni implementa esos métodos.

**Impacto:** el QR puede no tener URL base y el control remoto no puede sincronizarse con esta Activity. Los botones locales de la pantalla principal pueden seguir funcionando, pero no debe anunciarse el modo aula como operativo en esta configuración.

### F5-02 — Permisos de conectividad solicitados sin operación nativa demostrada (alto)

`AndroidConnectivity` solo consulta y solicita permisos. No contiene APIs de Bluetooth, Wi-Fi P2P, sockets ni descubrimiento de pares. La respuesta de `onRequestPermissionsResult` tampoco comunica el resultado de conectividad al JavaScript.

**Impacto:** se solicitan permisos sensibles sin una función que los consuma y el frontend no puede confirmar si fueron concedidos.

### F5-03 — Bluetooth ADVERTISE se solicita junto con SCAN/CONNECT (medio)

No se encontró publicidad BLE. Pedir ADVERTISE sin una función de anuncio contradice el principio de mínimo privilegio.

### F5-04 — Falta de permisos Bluetooth heredados si se añade soporte API 23–30 (medio, condicionado)

El Manifest actual no declara `BLUETOOTH` ni `BLUETOOTH_ADMIN` limitados a API 30. Esto no afecta a las funciones actuales que no usan Bluetooth, pero debe resolverse antes de implementar BLE compatible con Android 6–11.

### F5-05 — No hay prueba física de ciclo de permisos ni conectividad (pendiente)

La compilación CI valida construcción, no diálogos de permiso, reconocimiento, descubrimiento, conexiones, suspensión/reanudación ni comunicación entre teléfonos.

## 6. Seguridad y privacidad observadas

- `allowBackup=false`, `usesCleartextTraffic=false` y mixed content bloqueado.
- Acceso de archivos locales restringido: acceso transversal desde file URLs y acceso universal deshabilitados.
- La navegación externa HTTPS se deriva fuera del WebView.
- Los puentes JavaScript nativos están disponibles para el contenido local cargado en el WebView. Debe mantenerse la restricción de navegación a assets confiables; no exponer esos puentes a contenido web externo.
- No se observó permiso de ubicación, cámara, contactos ni almacenamiento amplio en el Manifest revisado.
- `INTERNET` no debe interpretarse como autorización para enviar datos del juego a un servidor. No se observó en esta revisión una política de sincronización en nube implementada por MainActivity.

## 7. Plan de corrección recomendado

1. Decidir si el modo aula será realmente local por hotspot/Wi-Fi (servidor HTTP + sockets) o por Bluetooth. No mezclar permisos de tecnologías que no se usarán.
2. Implementar el servicio Android y el puente `Android` que espera el frontend, o retirar/deshabilitar de forma explícita la interfaz de aula offline hasta que exista.
3. Solicitar permisos justo antes de la operación concreta y solo los estrictamente necesarios. Comunicar concesión/denegación al frontend.
4. Si se implementa BLE, definir compatibilidad API 23–30 y API 31+ por separado; no pedir ADVERTISE si solo se escanea y conecta.
5. Si se implementa Wi-Fi Direct, agregar el flujo completo de descubrimiento, permisos, conexión, ciclo de vida y manejo de cambios de estado; no confundirlo con usar un hotspot existente.
6. Añadir pruebas instrumentadas o manuales en Android 6/10/11, Android 12, Android 13 y Android 14–16, según dispositivos disponibles.
7. Probar denegación, “no volver a preguntar”, Bluetooth apagado, Wi-Fi apagado, pérdida de red, rotación/cambio de Activity, segundo plano y cierre.

## 8. Veredicto de Fase 5

**Auditoría estática completada; correcciones funcionales de conectividad pendientes.**

No se retiraron permisos ni se modificó el comportamiento del juego en esta fase, porque hacerlo sin definir el transporte real podría romper una función prevista. La siguiente fase debe resolver F5-01/F5-02 antes de considerar validado el modo aula offline. La prueba en dispositivo físico sigue siendo obligatoria.
