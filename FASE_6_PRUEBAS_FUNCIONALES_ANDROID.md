# Fase 6 — Pruebas funcionales en dispositivo Android

**Proyecto:** Así los dentistas lo dijeron  
**Rama:** `feature/android-concurso-integral-2027`  
**Base de auditoría:** Fase 5, commit `aa40e2ffa557e23449d0cd43767735d4dec7e82d`  
**Estado:** Preparación de pruebas completada; ejecución física pendiente.

## 1. Límite de esta ejecución

No hay una sesión ADB/emulador ni un dispositivo Android conectado a este entorno. Por tanto, no se declara que se hayan ejecutado pruebas reales de instalación, permisos, audio, suspensión, WebView o conectividad. La compilación CI no sustituye estas pruebas.

La Fase 5 encontró que los módulos web de aula offline esperan métodos de un objeto `Android` que no está expuesto por `MainActivity`. En consecuencia, el aula offline/QR y el control remoto se consideran **no validados** y no deben marcarse como aprobados en esta fase.

## 2. Matriz de pruebas manuales

Registrar cada caso como PASS, FAIL o BLOCKED. Adjuntar versión de Android, modelo, versión de la app y evidencia cuando falle.

| ID | Área | Procedimiento | Resultado esperado | Estado |
|---|---|---|---|---|
| D-01 | Instalación | Instalar APK Debug en dispositivo limpio. | Instala sin error y abre la pantalla inicial. | PENDIENTE |
| D-02 | Inicio | Abrir/cerrar la app y repetir el inicio. | No se cierra inesperadamente; interfaz y recursos cargan. | PENDIENTE |
| D-03 | WebView | Recorrer inicio, configuración, selección de especialidad y partida. | Navegación y controles responden; no hay pantalla en blanco. | PENDIENTE |
| D-04 | Bancos | Iniciar partidas de varias categorías y avanzar rondas. | Preguntas y respuestas cargan sin errores ni bancos vacíos. | PENDIENTE |
| D-05 | Audio | Activar/desactivar sonido y reproducir efectos. | Efectos se escuchan y el control global respeta el estado. | PENDIENTE |
| D-06 | TTS | Usar narración en español y, si aplica, inglés. | Voz disponible o fallback controlado; no bloquea la partida. | PENDIENTE |
| D-07 | Micrófono | Iniciar reconocimiento de voz y conceder permiso. | Se abre el reconocedor del sistema y el resultado vuelve a la app. | PENDIENTE |
| D-08 | Denegación | Denegar micrófono; volver a intentar. | La app no se cierra y comunica fallo/permiso denegado. | PENDIENTE |
| D-09 | Permiso persistente | Denegar y seleccionar “no volver a preguntar”; reintentar. | No queda bloqueada; explica cómo habilitar permiso en Ajustes. | PENDIENTE |
| D-10 | Bluetooth | Abrir flujo de conectividad, con Bluetooth apagado y encendido. | Registrar si aparece una solicitud injustificada o si el flujo no existe. No marcar conectividad como aprobada sin transferencia real. | PENDIENTE / BLOQUEADO |
| D-11 | Wi-Fi | Probar Wi-Fi apagado/encendido y hotspot disponible. | Registrar comportamiento; no considerar QR como conexión por sí mismo. | PENDIENTE / BLOQUEADO |
| D-12 | Aula offline | Abrir panel QR y conectar un segundo teléfono a la misma red. | Solo PASS si el QR abre una página servida por el dispositivo y hay intercambio real de estado. | BLOQUEADO por F5-01/F5-02 |
| D-13 | Pulsadores remotos | Enviar pulsación desde segundo teléfono. | Solo PASS si se refleja una única pulsación correcta en la pantalla anfitriona. | BLOQUEADO por F5-01/F5-02 |
| D-14 | Temporizador | Dejar correr, pausar, reanudar y cambiar de ronda. | Cuenta regresiva y estado se mantienen coherentes. | PENDIENTE |
| D-15 | Segundo plano | Cambiar a otra app y volver. | No se bloquea; temporizador y audio quedan en estado coherente. | PENDIENTE |
| D-16 | Rotación/ciclo de vida | Con la app abierta, probar cambios de orientación permitidos y volver desde segundo plano. | No se pierde ni corrompe la partida. La actividad está configurada en horizontal. | PENDIENTE |
| D-17 | Navegación externa | Abrir una fuente HTTPS desde la app. | Se abre fuera del WebView; los puentes nativos no quedan expuestos a la web externa. | PENDIENTE |
| D-18 | Cierre | Salir de partida y cerrar la app. | TTS se detiene y no quedan errores de cierre. | PENDIENTE |

## 3. Secuencia de prueba recomendada

1. Instalar la variante Debug en un dispositivo de prueba.
2. Probar primero inicio, WebView, bancos, temporizador, efectos y narración.
3. Probar micrófono en tres escenarios: permiso concedido, denegado y denegado permanentemente.
4. Repetir los casos de audio/voz con conexión a Internet y sin ella; el reconocedor de Android puede depender del servicio instalado y no se debe asumir que funciona offline.
5. Probar segundo plano, reanudación, cierre y reapertura.
6. Probar aula offline solo después de resolver F5-01 y F5-02. El código actual no ofrece evidencia de un servidor o puente de sincronización Android.

## 4. Registro del dispositivo

Completar durante la ejecución:

- Modelo:
- Versión Android / API:
- Versión de app:
- APK / commit instalado:
- Fecha:
- Segundo dispositivo y versión Android (si aplica):
- Red usada (Wi-Fi / hotspot / ninguna):
- Casos FAIL y pasos para reproducir:
- Evidencia (capturas/logcat):

## 5. Criterios de cierre

La Fase 6 se podrá cerrar cuando:
- D-01 a D-09 y D-14 a D-18 tengan resultado PASS o una excepción documentada.
- Los fallos tengan pasos de reproducción y corrección.
- D-12 y D-13 se mantengan BLOCKED hasta que se implemente el puente/servicio Android o se retire explícitamente esa función.
- Se pruebe al menos un dispositivo físico de la versión Android objetivo y, para compatibilidad, otro dispositivo de una versión anterior soportada.

## 6. Veredicto

**Fase 6 parcialmente preparada, no completada.** La matriz y los criterios están definidos. La ejecución real queda pendiente de un APK Debug instalado en dispositivo físico y de evidencia de las pruebas. No se inventan resultados de hardware que este entorno no puede observar.
