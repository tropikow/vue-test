import Card from "@/components/Card";
import StartTestButton from "@/components/StartTestButton";
import { allQuestions } from "@/lib/questions";
import { TEST_DURATION_MS } from "@/lib/store";

const topics = [...new Set(allQuestions.map((q) => q.topic))];

export default function Home() {
  const durationMinutes = TEST_DURATION_MS / 60000;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
      <div className="flex w-full max-w-2xl flex-col gap-6">
        <div className="text-center">
          <span className="mb-4 inline-flex size-16 items-center justify-center rounded-2xl bg-vue-500 text-3xl font-black text-white">
            V
          </span>
          <h1 className="text-3xl font-black text-night-900 sm:text-4xl">
            Test técnico de Vue 3
          </h1>
          <p className="mt-2 text-night-800/70">
            Entrevista para nivel <strong>Mid-Senior</strong> · Vue 3.5+, Composition API y
            ecosistema moderno
          </p>
        </div>

        <Card>
          <h2 className="mb-4 text-lg font-bold text-night-900">Reglas del examen</h2>
          <ul className="flex flex-col gap-3 text-sm text-night-800">
            <li className="flex gap-3">
              <span className="font-bold text-vue-600">⏱</span>
              <span>
                Tienes <strong>{durationMinutes} minutos</strong>. Al agotarse el tiempo, el test
                se cierra automáticamente y no podrás editar ninguna respuesta.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-vue-600">❓</span>
              <span>
                {allQuestions.length} preguntas de opción múltiple (una respuesta correcta por
                pregunta). Intenta responder la mayor cantidad posible.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-vue-600">🧭</span>
              <span>
                Puedes navegar libremente entre preguntas y cambiar tus respuestas mientras quede
                tiempo. Cada respuesta se guarda automáticamente en el servidor.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-vue-600">📊</span>
              <span>
                Calificación doble: % de aciertos sobre lo respondido, % de aciertos sobre el
                total de preguntas, y el promedio de ambas como nota final.
              </span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-night-800/5 px-3 py-1 text-xs font-medium text-night-800"
              >
                {topic}
              </span>
            ))}
          </div>
        </Card>

        <StartTestButton />
      </div>
    </main>
  );
}
