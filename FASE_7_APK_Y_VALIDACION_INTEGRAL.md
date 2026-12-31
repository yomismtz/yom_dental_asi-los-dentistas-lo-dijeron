# Fase 7 — APK Debug y validación integral en dispositivo

**Proyecto:** Así los dentistas lo dijeron  
**Rama:** `feature/android-concurso-integral-2027`  
**Alcance:** generar y entregar APK Debug de prueba; instalarlo en dispositivo; validar firma, permisos y funcionamiento. No publicar Release.

## 1. Construcción y entrega

El workflow `Android branch validation` compila `assembleDebug` y publica el APK como artefacto de GitHub Actions con el nombre `asi-los-dentistas-debug-apk`. La retención del artefacto es de 14 días. El APK Debug es de pruebas y no es una compilación firmada para distribución.

## 2. Verificaciones en CI

- Validación de los bancos de preguntas y reglas del torneo.
- Comprobación de sintaxis JavaScript.
- Compilación de la variante Debug.
- Conservación del bloqueo de Release cuando no existe keystore de distribución.
- El resultado verde de CI acredita compilación, no instalación ni funcionamiento físico.

## 3. Verificación física pendiente

Instalar el APK en un dispositivo Android de prueba y registrar:
- Instalación, apertura y cierre.
- Carga de WebView y bancos.
- Efectos de sonido, narración TTS y reconocimiento de voz.
- Permisos concedidos, denegados y denegados permanentemente.
- Temporizador, pausa/reanudación, segundo plano y retorno.
- Navegación externa y comportamiento sin conexión.
- Errores reproducibles y evidencia de Logcat/capturas.

Los casos de aula offline/QR y pulsadores remotos permanecen bloqueados hasta resolver la brecha del puente Android descrita en la auditoría de Fase 5. No se deben marcar como aprobados por el mero hecho de compilar.

## 4. Partida integral

Ejecutar al menos una partida completa de ocho rondas. Verificar:
- Multiplicadores: rondas 1–2 ×1, 3–4 ×2 y 5–8 ×3.
- Temporizador configurado (10, 15, 20 o 30 segundos; predeterminado 30).
- Tres strikes por turno y oportunidad de robo del Banco para el rival.
- Puntaje, cambio de turno, cierre de ronda y resultado final coherentes.
- Ausencia de cierres inesperados, bloqueo de interfaz o pérdida de estado.

## 5. Criterio de cierre

La Fase 7 solo se cierra cuando:
1. El APK Debug se descarga e instala correctamente.
2. Se registra la identidad del APK/commit y la firma Debug esperada.
3. Los permisos y flujos principales se prueban en dispositivo real.
4. Se completa una partida de ocho rondas sin errores bloqueantes.
5. Los fallos y funciones bloqueadas quedan documentados.

**Estado inicial:** automatización de compilación y entrega preparada; instalación y pruebas físicas pendientes. No se afirma que el APK haya sido probado en hardware.
