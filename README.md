# Test técnico de Vue 3 · Mid-Senior

Aplicación web para realizar una entrevista técnica de **Vue 3 (versión 3.5+)** orientada a un perfil **mid-senior**. El examen consta de **200 preguntas de opción múltiple**, dura **60 minutos** y se evalúa con un sistema de **calificación doble**.

Construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**.

## Cómo funciona el examen

1. El candidato inicia el test desde la pantalla principal. El servidor crea una sesión con la marca de tiempo de inicio y baraja el orden de las 200 preguntas.
2. Durante 60 minutos responde preguntas de opción múltiple (A–D). Cada respuesta se guarda automáticamente en el servidor y puede cambiarse mientras quede tiempo.
3. El test termina cuando el candidato lo finaliza manualmente o cuando se agota el tiempo. A partir de ese momento **el backend rechaza cualquier intento de respuesta o edición**.
4. Se muestran los resultados con la revisión completa de cada pregunta respondida (correcta/incorrecta y cuál era la respuesta correcta).

### Control del tiempo

El límite de una hora se aplica en **dos capas**:

- **UI**: un temporizador visible (sincronizado con la hora del servidor mediante un offset, para que adelantar el reloj local no sirva de nada) cambia de color al quedar 10 y 2 minutos, y al llegar a cero finaliza el test automáticamente.
- **Backend**: cada sesión almacena `startedAt + durationMs`. Todo guardado de respuesta valida el tiempo en el servidor; si la sesión expiró o ya fue finalizada responde `410 Gone`. Aunque se manipule el cliente, no es posible responder fuera de tiempo.

Recargar la página no pierde el progreso: la sesión vive en el servidor y el cliente se resincroniza (respuestas guardadas y tiempo restante) al volver a cargar.

### Sistema de evaluación doble

Al finalizar se calculan dos puntuaciones y su promedio:

| Métrica | Fórmula | Qué mide |
|---|---|---|
| Sobre respondidas | `correctas / respondidas × 100` | Precisión: de lo que contestó, cuánto acertó |
| Sobre el total | `correctas / 200 × 100` | Cobertura: aciertos frente al examen completo |
| **Nota final** | `(precisión + cobertura) / 2` | Promedio de ambas evaluaciones |

Ejemplo: 80 respondidas con 60 correctas → 75% de precisión, 30% de cobertura, **nota final 52.5%**.

Este esquema premia tanto responder bien como avanzar: responder poco pero perfecto no basta, y responder todo al azar tampoco.

### Banco de preguntas

200 preguntas en español, nivel mid-senior, repartidas en cuatro áreas (50 c/u):

- **Reactividad** — `ref`/`reactive`/`shallowRef`, `computed`, `watch` vs `watchEffect`, `flush`, `effectScope`, `customRef`, pérdida de reactividad, novedades 3.4/3.5.
- **Componentes** — `defineProps`/`defineEmits`/`defineModel`/`defineExpose`, slots, provide/inject, `Teleport`, `Suspense`, `KeepAlive`, componentes asíncronos, `useTemplateRef`, `useId`.
- **Router y Estado** — Vue Router 4 (guards y su orden, lazy loading, rutas anidadas), Pinia (`storeToRefs`, `$patch`, `$subscribe`, plugins, SSR), composables con estado.
- **Avanzado** — rendimiento (`v-memo`, `v-once`, hidratación), TypeScript con Vue, testing con Vitest/Vue Test Utils, SSR/Nuxt, seguridad, Options vs Composition API.

El orden de las preguntas se baraja por sesión. El API **nunca envía `answerIndex` al cliente**: la corrección se hace exclusivamente en el servidor.

## Puesta en marcha

```bash
pnpm install
pnpm dev        # desarrollo en http://localhost:3000
```

Producción:

```bash
pnpm build
pnpm start
```

## Arquitectura

```
app/
  page.tsx                          # Pantalla de inicio con reglas del examen
  test/[id]/page.tsx                # Página del examen (monta TestRunner)
  results/[id]/page.tsx             # Resultados (Server Component, califica en servidor)
  api/session/route.ts              # POST  → crea la sesión
  api/session/[id]/route.ts         # GET   → estado: preguntas (sin respuestas), avance, expiración
  api/session/[id]/answers/route.ts # PUT   → guarda una respuesta (valida tiempo, 410 si expiró)
  api/session/[id]/finish/route.ts  # POST  → finaliza la sesión
components/
  TestRunner.tsx     # Orquestador del examen (cliente): estado, autosave, autofinish
  Timer.tsx          # Cuenta regresiva sincronizada con el servidor
  QuestionCard.tsx   # Pregunta con opciones A–D
  QuestionNav.tsx    # Mapa navegable de las 200 preguntas
  ProgressBar.tsx    # Avance de respondidas
  ScoreCard.tsx      # Tarjeta de puntuación en resultados
  ReviewItem.tsx     # Revisión pregunta a pregunta
  Button.tsx, Card.tsx, Badge.tsx, StartTestButton.tsx
lib/
  types.ts           # Contratos compartidos (Question, Session, TestResults…)
  questions/         # Banco de 200 preguntas en 4 archivos por tema + agregador
  store.ts           # Persistencia de sesiones en disco (.data/sessions) y reglas de tiempo
  grading.ts         # Cálculo de la evaluación doble y revisión
```

### API

| Método | Ruta | Descripción | Errores |
|---|---|---|---|
| `POST` | `/api/session` | Crea sesión; devuelve `sessionId`, `expiresAt`, `totalQuestions` | — |
| `GET` | `/api/session/:id` | Preguntas (sin respuesta correcta), respuestas guardadas, `expiresAt`, `serverNow`, `locked` | `404` |
| `PUT` | `/api/session/:id/answers` | Guarda `{ questionId, optionIndex }` | `400` inválida, `404`, `410` tiempo agotado |
| `POST` | `/api/session/:id/finish` | Cierra la sesión (idempotente) | `404` |

### Persistencia

Las sesiones se guardan como JSON en `.data/sessions/<id>.json` (directorio ignorado por git). No requiere base de datos; para producción real bastaría sustituir `lib/store.ts` por un repositorio sobre Postgres/Redis manteniendo la misma interfaz.

### Decisiones de diseño

- **Opción múltiple** en lugar de respuesta escrita: con 200 preguntas en 60 minutos (~18 s por pregunta) escribir sería inviable; seleccionar de una lista maximiza las respuestas obtenidas en el tiempo y permite corrección automática objetiva.
- **Guardado incremental**: cada selección hace `PUT` inmediato, así un cierre de pestaña o caída de red no pierde el avance y el corte por tiempo captura el estado real.
- **Hora del servidor como única verdad**: el cliente solo pinta la cuenta regresiva; expiración y bloqueo se deciden en el backend.
