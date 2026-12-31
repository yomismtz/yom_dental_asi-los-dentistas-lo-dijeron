# Auditoría técnica — Fase 1
Fecha: 2026-12-30

## Alcance y protección
- Repositorio: `yomismtz/yom_dental_asi-los-dentistas-lo-dijeron`.
- Rama de trabajo: `feature/android-concurso-integral-2027`.
- Base verificada: `main` en `98ddf0e2d13eca8b7f05b8d4178a0b362cf784e6` (commit del 2026-12-29).
- Esta auditoría es de solo lectura sobre el código existente. No se modificó `main`, no se integraron PR, no se ejecutó despliegue ni se sustituyeron artefactos de producción.

## Estado de repositorio y CI
- La rama nueva apunta inicialmente al mismo SHA que `main`; queda aislada de los PR abiertos.
- PR #1 continúa abierto y en borrador. PR #4 continúa abierto.
- En el commit actual de `main`, el workflow Android terminó correctamente el 2026-12-29: validaciones configuradas, compilación AAB y APK, y carga de artefactos.
- En el mismo commit, el workflow de GitHub Pages terminó correctamente.
- La ejecución de PR #4 del 2026-12-28 falló en el paso «Pruebas end-to-end de interacción y táctiles»; las validaciones de bancos, traducción y sintaxis que aparecen antes de ese paso finalizaron correctamente. No se pudo recuperar el detalle del log del fallo, por lo que no se atribuye una causa concreta.
- La rama nueva no tiene ejecuciones de Actions. El workflow de Android de `main` no declara evento `pull_request`; por tanto, no hay una comprobación automática configurada para cada cambio en esta rama.

## Hallazgos prioritarios

### P1 — Firma de compilaciones Release no garantizada
`app/build.gradle` usa la firma de upload solo si están presentes las cuatro variables de entorno. Si faltan, firma el tipo `release` con la clave debug. El workflow genera AAB y APK con nombre de release y ejecuta `jarsigner -verify ... || true`, que no hace fallar el job ante una verificación fallida. Una ejecución verde no demuestra que el artefacto esté firmado con la clave de publicación correcta ni que sea apto para Play Console.
Acción recomendada: separar compilación de prueba y publicación; exigir keystore y verificación estricta para cualquier artefacto de distribución, y no llamar «release publicable» al fallback debug.

### P1 — Permisos Android de conectividad con rama inalcanzable
En `MainActivity.java`, `ConnectivityBridge.needsRuntimePermission()` y `requestPermissions()` comprueban primero SDK >= 31 para Bluetooth y después SDK >= 33 para `NEARBY_WIFI_DEVICES`. En Android 13 o posterior, la segunda condición queda inalcanzable. Además, el chequeo devuelve el estado de Bluetooth antes de consultar Wi-Fi. Debe definirse qué transporte se usa realmente y solicitar cada permiso por separado, según versión y función.

### P1 — WebView y bridges nativos necesitan endurecimiento
El WebView habilita JavaScript y varios bridges nativos; también mantiene `setAllowFileAccessFromFileURLs(true)` y usa un `WebViewClient` sin política explícita de navegación. Aunque `setAllowUniversalAccessFromFileURLs(false)` está activo, la combinación requiere restringir navegación a recursos locales confiables y evitar que contenido remoto pueda ejecutarse en el WebView con acceso a bridges. Evaluar WebViewAssetLoader, política de navegación allowlist y reducción de acceso a archivos.

### P1 — Validación de bancos no cubre una única fuente de verdad
El runtime (`app.js`) declara 47 archivos: 45 bancos `bank44_original_01..45.json`, más `nomenclatura_etimologia_300.json` y `laboratorio_ortodoncia_ortopedia_300.json`. El CI actual valida los 45 primeros y, por separado, 11 archivos `questions*.json` como banco legacy de 116 preguntas. No se observa una validación equivalente del conjunto exacto de 47 archivos que carga el runtime.
El script `scripts/audit_4700.py` tampoco coincide con el árbol actual: busca `curiosidades_odontologia_300.json` (no presente) y recorre todos los `bank44_*.json`, incluidos ficheros auxiliares que no aparecen en la lista `BANK_FILES` del runtime. No debe considerarse una validación fiable del conjunto en uso sin actualizar su alcance.

### P1 — Documentación de reglas y contenido desactualizada
El README describe 116 preguntas, cronómetro de 20 segundos y multiplicadores de ronda ×1 a ×8. El runtime principal declara 8 rondas, 30 segundos y multiplicadores ×1, ×2 y ×3 por bloques. También carga 47 archivos de banco, no solo el conjunto de 116 preguntas. Debe corregirse la documentación después de fijar las reglas oficiales.

### P2 — Reproducibilidad local
No hay Gradle Wrapper en el árbol del repositorio. El README requiere Gradle instalado globalmente, mientras que Actions instala Gradle 8.13. Esto hace menos reproducible la compilación local y puede producir diferencias entre entornos.

### P2 — Capas JavaScript y ciclo de vida
`index.html` carga numerosas capas globales en secuencia; varios módulos envuelven o sustituyen funciones de módulos anteriores (por ejemplo, `showRound`, `narratorRead`, `startNewGame` y funciones de audio). No se recomienda una reescritura global. Antes de cambiar lógica, documentar el orden de carga, identificar contratos y añadir pruebas de regresión para cada modo.
El código de audio, temporizadores y snapshot usa intervalos y listeners globales. Hay que verificar pausa/reanudación, rotación, segundo plano y destrucción de Activity en dispositivos reales.

### P2 — Voz y modo offline
El reconocimiento usa `RecognizerIntent.ACTION_RECOGNIZE_SPEECH`, es decir, un servicio de reconocimiento del dispositivo; su disponibilidad y operación sin conexión dependen del motor instalado y de sus paquetes de idioma. No debe anunciarse como reconocimiento offline garantizado. El TTS también depende del motor de voz instalado.

## Reglas actuales observadas en runtime
- `GAME_SIZE = 8`.
- `TURN_SECONDS = 30`.
- Multiplicadores: rondas 1–2 ×1; 3–4 ×2; 5–8 ×3.
- El banco se carga mediante `Promise.all` de los 47 archivos declarados en `BANK_FILES`; si uno falla, la carga completa entra en el bloque de error.
- El matching tiene umbrales distintos por modo: `v2.js` usa >=0.84 para aceptación automática y >=0.64 para revisión; `careo.js` usa la misma separación. Otros modos deben revisarse para centralizar criterios.

## Limitaciones de esta auditoría
- La inspección se realizó contra archivos y metadatos de GitHub.
- No se pudo clonar el repositorio ni ejecutar Gradle/Node/Python localmente desde este entorno por falta de resolución de red hacia GitHub.
- Los estados de CI citados son ejecuciones remotas existentes; no sustituyen una nueva compilación ni pruebas en dispositivos.
- No se verificó el certificado criptográfico de los artefactos AAB/APK descargados.

## Orden de corrección recomendado
1. Añadir workflow de validación para PR/rama de desarrollo (sin publicar artefactos ni desplegar Pages).
2. Crear validador del conjunto runtime de 47 bancos y resolver discrepancias entre validadores/documentación.
3. Corregir permisos Android y endurecer WebView/bridges.
4. Definir una sola configuración de reglas de concurso y alinear README, UI y modos.
5. Añadir pruebas unitarias/regresión para puntuación, turnos, robo, careo, cronómetros, recuperación y audio.
6. Separar firma de prueba y firma de distribución; validar certificados de forma obligatoria.
7. Ejecutar compilación y pruebas en CI de la rama y en dispositivos Android antes de considerar una entrega.

## Estado
Fase 0: rama creada y verificada.
Fase 1: auditoría estática y de CI documentada. No se han aplicado correcciones funcionales ni se ha publicado ningún artefacto.


## Fase 2 — Correcciones P1 aplicadas en rama de trabajo

Fecha: 2026-12-30. Cambios limitados a `feature/android-concurso-integral-2027`.

### Android / WebView
- Se corrigió la comprobación de permisos de Bluetooth y Wi-Fi cercano para que Android 13+ no quede excluido por una condición anterior.
- La solicitud de permisos ahora construye la lista según la versión de Android.
- Se deshabilitó el acceso de un origen `file://` a otros archivos `file://`, el acceso universal desde archivos y el contenido mixto.
- Se agregó política de navegación: se permiten únicamente recursos bajo `file:///android_asset/`; las URL HTTPS se derivan al navegador externo y los demás esquemas se bloquean.
- Se restringió `AndroidAssets.readText` a nombres de bancos JSON previstos, en lugar de permitir leer cualquier asset por nombre.
- No se modificaron los bancos ni la lógica de juego.

### Validación de los bancos runtime
- Se añadió `scripts/validate_runtime_banks.py`, que valida los 47 archivos declarados por `BANK_FILES`.
- El validador admite los dos formatos que existen en el árbol: listas de preguntas y objetos con `questions[]`; también valida respuestas en pares `[texto, puntos]`, objetos `{text, points}` y bancos con `accepted_answers/game_weights`.
- Se verificaron 5,100 registros brutos (4,500 en los 45 bancos originales y 600 en los dos bancos ampliados).
- Se detectaron 262 prompts repetidos entre los registros ampliados; el runtime ya elimina duplicados al normalizar el conjunto. El validador los informa, no los trata como fallo estructural.
- Se detectó una respuesta duplicada en `bank44_original_13.json`, pregunta 12 («procedimiento autorizado»). Se deja como advertencia editorial; no se cambió el contenido clínico sin revisión académica.

### CI de desarrollo
- Se añadió `.github/workflows/android-branch-validation.yml`, limitado a esta rama y a ejecución manual.
- Incluye validadores existentes, validador de los 47 bancos y comprobaciones de sintaxis JavaScript.
- Se añadió compilación `assembleDebug` sin subir APK/AAB ni ejecutar despliegues.
- La ejecución de validación de bancos y sintaxis finalizó correctamente en la ejecución #5 de Actions.
- La primera configuración del SDK falló porque el runner no tenía la ruta fija `/usr/local/android/sdk/cmdline-tools/latest/bin/sdkmanager`. Se reemplazó por `android-actions/setup-android@v4`, que evita solicitar el paquete obsoleto `tools`. La ejecución #9 completó correctamente `assembleDebug`; la ejecución #10 verifica la variante final del comando `sdkmanager` desde PATH.

### Límites de esta fase
- No se modificó `main`, Pages, producción ni los PR #1 y #4.
- No se generó ni publicó un APK/AAB de distribución.
- La compilación Android y las pruebas de WebView en dispositivos físicos todavía no se consideran verificadas hasta que concluya el workflow y se prueben los flujos en Android real.


## Fase 3 — Reglas del concurso y documentación unificadas

Fecha: 2026-12-30. Cambios limitados a `feature/android-concurso-integral-2027`.

- Se estableció como referencia documental el contrato implementado por `app.js`, `v2.js`, `specialties.js` y `careo.js`: 8 rondas; multiplicadores ×1 (rondas 1–2), ×2 (3–4) y ×3 (5–8); cronómetro predeterminado de 30 segundos.
- Se documentó que el cronómetro puede configurarse en 10, 15, 20 o 30 segundos. Por tanto, «30 segundos» es el valor inicial, no una duración invariable.
- Se describieron strikes, cambio de turno, robo de una sola respuesta, pérdida del Banco, asignación manual y desempate sin modificar la lógica de puntuación.
- Se corrigió el inventario documental: el runtime carga 47 archivos y 5,100 registros brutos; el número efectivo de preguntas únicas puede ser menor por deduplicación y filtros.
- Se corrigieron los requisitos de compilación para coincidir con el workflow de esta rama (JDK 17, Android SDK 36, Gradle 8.13) y se retiró la afirmación de que el workflow actual sube un APK como artefacto.
- Se añadió `scripts/validate_tournament_rules.py` y se integró al workflow branch-only para comprobar que constantes, multiplicadores, opciones de tiempo e instrucciones no vuelvan a divergir.
- No se modificaron preguntas, respuestas, ponderaciones, algoritmos de puntuación, tiempos predeterminados ni lógica de turnos.
