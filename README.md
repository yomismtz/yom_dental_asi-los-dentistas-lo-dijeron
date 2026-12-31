# Así los dentistas lo dijeron 🦜🦷

Juego educativo de odontología para Android y web, inspirado en la dinámica de concursos de respuestas populares. Su nombre oficial es **Así los dentistas lo dijeron**.

## Sitio oficial

- Web: https://yomismtz.github.io/100-dentistas-dijeron/ (la ruta conserva el nombre histórico del repositorio; el título oficial del juego es **Así los dentistas lo dijeron**).
- Política de privacidad: https://yomismtz.github.io/100-dentistas-dijeron/privacy.html
- Seguridad de datos: https://yomismtz.github.io/100-dentistas-dijeron/data-safety.html
- Términos de uso: https://yomismtz.github.io/100-dentistas-dijeron/terms.html

## Reglas vigentes del concurso

Estas son las reglas del modo principal de concurso, de acuerdo con el runtime de esta rama:

- Participan **dos equipos**. También existe un modo de práctica contra la computadora.
- Cada partida consta de **8 rondas**; cada ronda presenta una pregunta distinta seleccionada del banco disponible para la modalidad o especialidad elegida.
- Los multiplicadores se aplican por bloques: rondas 1–2, **×1**; rondas 3–4, **×2**; rondas 5–8, **×3**. La ronda 8 se presenta como Gran Final.
- El cronómetro inicia en **30 segundos** por respuesta. En Accesibilidad/Configuración, el moderador puede elegir 10, 15, 20 o 30 segundos. La misma configuración se utiliza en los flujos de respuesta y careo que la consultan.
- Una respuesta correcta revela su casilla y suma al Banco sus puntos base multiplicados por el multiplicador de la ronda.
- Cada equipo dispone de hasta **3 strikes** en su turno. Al tercer strike, el control pasa al equipo contrario.
- Si existe un Banco acumulado, el equipo contrario tiene **una sola respuesta** y el tiempo configurado para intentar robarlo. Si acierta una respuesta aún oculta, gana el Banco completo; si falla o se agota el tiempo, el Banco se pierde.
- Si no hay puntos acumulados, el equipo contrario recibe su oportunidad de turno. Si ambos equipos agotan sus oportunidades sin acertar, la ronda termina sin asignación de puntos.
- El moderador puede usar **DAR BANCO** para asignar manualmente el Banco al equipo elegido.
- El marcador final suma los bancos asignados durante las ocho rondas. En caso de empate, se activa el flujo de desempate disponible en el modo de juego.

## Bancos de preguntas

El runtime principal declara **47 archivos de banco**: 45 bancos originales de 100 registros cada uno y dos bancos ampliados de 300 registros cada uno, para **5,100 registros brutos**. El cargador normaliza y elimina preguntas duplicadas antes de usarlas; por ello, 5,100 no debe interpretarse como número garantizado de preguntas únicas ni como el número de preguntas de una partida.

Las modalidades por especialidad aplican filtros y requieren al menos 8 preguntas disponibles para iniciar. La meta editorial indicada por la interfaz es de 100 preguntas verificadas por especialidad. Los bancos y sus contenidos pueden evolucionar; la cantidad efectiva disponible depende de la selección y de la deduplicación del runtime.

## Contenido académico

Los puntos del tablero son ponderaciones lúdicas: la respuesta con mayor puntuación se presenta como la más popular dentro de la dinámica del juego, pero el orden no procede de una encuesta real de dentistas. La validez clínica de las respuestas debe distinguirse de su posición en el tablero. Los criterios y las correcciones documentadas están en `VALIDACION_PREGUNTAS.md`.

## Privacidad

La versión actual no requiere cuenta. Las preferencias y el progreso se guardan localmente. El manifiesto declara permisos de micrófono para reconocimiento de voz, Internet y dispositivos cercanos; consulta `docs/privacy.html` y `docs/data-safety.html`. La declaración de Google Play debe corresponder al comportamiento real del APK/AAB publicado.

## Compilar

Entorno usado por el workflow de validación de esta rama: **JDK 17**, **Android SDK 36** y **Gradle 8.13**.

```bash
gradle --no-daemon assembleDebug
```

El APK de depuración queda en `app/build/outputs/apk/debug/app-debug.apk`. El workflow de esta rama valida y compila la variante Debug; no publica APK/AAB de distribución ni despliega GitHub Pages.
