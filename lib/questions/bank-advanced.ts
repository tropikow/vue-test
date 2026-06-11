import type { Question } from "../types";

export const advancedQuestions: Question[] = [
  {
    id: "a1",
    topic: "Avanzado",
    question:
      "En Vue 3, ¿qué efecto tiene aplicar v-memo con un array de dependencias vacío?\n<div v-memo=\"[]\">...</div>",
    options: [
      "El subárbol se re-renderiza en cada actualización porque no hay dependencias que memorizar.",
      "Lanza una advertencia en desarrollo porque el array no puede estar vacío.",
      "El subárbol se renderiza una sola vez y nunca se actualiza, equivalente funcional a v-once.",
      "Vue infiere automáticamente las dependencias usadas dentro del subárbol.",
    ],
    answerIndex: 2,
  },
  {
    id: "a2",
    topic: "Avanzado",
    question:
      "Dado este código:\nconst list = shallowRef([{ name: \"A\" }]);\nlist.value[0].name = \"B\";\n¿Qué ocurre con la vista que renderiza la lista?",
    options: [
      "No se actualiza: con shallowRef solo la reasignación completa de .value dispara reactividad, no las mutaciones internas.",
      "Se actualiza, porque shallowRef hace reactivo el primer nivel del array y sus elementos.",
      "Se actualiza en el siguiente tick, porque shallowRef agrupa mutaciones profundas.",
      "Lanza un error en modo estricto porque los elementos de un shallowRef son de solo lectura.",
    ],
    answerIndex: 0,
  },
  {
    id: "a3",
    topic: "Avanzado",
    question: "¿Cuál es el comportamiento exacto de la directiva v-once?",
    options: [
      "Permite que el elemento emita eventos una sola vez y luego los ignora.",
      "Renderiza el elemento solo cuando entra por primera vez en el viewport.",
      "Difiere el renderizado del elemento hasta el primer tick después del montaje.",
      "Renderiza el elemento o componente una sola vez y omite todas las actualizaciones futuras, tratándolo como contenido estático.",
    ],
    answerIndex: 3,
  },
  {
    id: "a4",
    topic: "Avanzado",
    question:
      "¿Cuál es el riesgo real de usar el índice del array como key en un v-for de ítems con estado interno (inputs, componentes)?",
    options: [
      "Vue lanza una advertencia y desactiva la reactividad de esa lista.",
      "Al insertar o reordenar ítems, Vue parchea los nodos in-place y el estado interno puede quedar asociado al ítem equivocado.",
      "El rendimiento empeora siempre, porque las keys numéricas obligan a recrear todos los nodos.",
      "No hay riesgo: el índice es tan válido como cualquier id estable.",
    ],
    answerIndex: 1,
  },
  {
    id: "a5",
    topic: "Avanzado",
    question:
      "Con defineAsyncComponent({ loader, loadingComponent }), ¿cuándo se muestra loadingComponent si no se configura delay?",
    options: [
      "Tras 200 ms (delay por defecto); si el componente carga antes, loadingComponent nunca llega a mostrarse.",
      "Inmediatamente, desde el primer render, hasta que el loader resuelva.",
      "Solo si también se define errorComponent, porque comparten configuración.",
      "Tras 3000 ms, que es el timeout por defecto del loader.",
    ],
    answerIndex: 0,
  },
  {
    id: "a6",
    topic: "Avanzado",
    question:
      "En Vue 3.5, ¿cómo se configura la hidratación perezosa (lazy hydration) de un componente asíncrono para que hidrate al ser visible?",
    options: [
      "Con la directiva v-lazy-hydrate en el template del componente padre.",
      "Envolviendo el componente en <Suspense hydrate=\"visible\">.",
      "Pasando hydrateOnVisible() en la opción hydrate de defineAsyncComponent.",
      "Con la opción hydration: \"lazy\" en defineComponent.",
    ],
    answerIndex: 2,
  },
  {
    id: "a7",
    topic: "Avanzado",
    question:
      "Si un componente padre se re-renderiza en Vue 3, ¿se re-renderizan también todos sus hijos?",
    options: [
      "Sí, siempre: el re-render desciende por todo el subárbol como en React sin memo.",
      "No necesariamente: cada componente rastrea sus propias dependencias reactivas y un hijo solo se re-renderiza si sus props u otras dependencias cambian.",
      "Solo si el hijo usa Options API; con Composition API nunca se re-renderizan en cascada.",
      "Sí, salvo que el hijo esté marcado con el atributo memo.",
    ],
    answerIndex: 1,
  },
  {
    id: "a8",
    topic: "Avanzado",
    question:
      "Para renderizar una lista de 50.000 filas con scroll fluido, ¿cuál es la estrategia más efectiva?",
    options: [
      "Usar v-memo en cada fila para memorizar todo el listado.",
      "Convertir la lista en un shallowRef, que evita renderizar los nodos no visibles.",
      "Usar v-once en el contenedor y forzar updates manuales con forceUpdate.",
      "Virtual scrolling: renderizar únicamente los ítems visibles en el viewport (p. ej. con una librería como vue-virtual-scroller).",
    ],
    answerIndex: 3,
  },
  {
    id: "a9",
    topic: "Avanzado",
    question:
      "Al usar v-memo en un v-for, ¿qué ocurre si olvidas incluir en el array una variable que sí se usa dentro del subárbol?",
    options: [
      "Renderizados obsoletos (stale): el subárbol no se actualizará cuando esa variable cambie.",
      "Vue detecta la dependencia faltante y la agrega automáticamente en tiempo de compilación.",
      "Se lanza un error en runtime indicando la dependencia omitida.",
      "El v-memo se desactiva por completo y la lista se renderiza normalmente.",
    ],
    answerIndex: 0,
  },
  {
    id: "a10",
    topic: "Avanzado",
    question:
      "Con declaración runtime de props, ¿cuál es la forma correcta de tipar una prop como interfaz User de TypeScript?",
    options: [
      "user: { type: User, required: true }",
      "user: { type: Object as PropType<User>, required: true }",
      "user: { type: PropType<User>, required: true }",
      "user: { type: Object, generic: \"User\", required: true }",
    ],
    answerIndex: 1,
  },
  {
    id: "a11",
    topic: "Avanzado",
    question:
      "Desde Vue 3.3, ¿cuál es la sintaxis más concisa y válida para tipar emits en <script setup lang=\"ts\">?",
    options: [
      "defineEmits<{ (e: \"change\"): number }>()",
      "defineEmits({ change: Number })",
      "defineEmits<\"change\">([{ id: Number }])",
      "defineEmits<{ change: [id: number] }>()",
    ],
    answerIndex: 3,
  },
  {
    id: "a12",
    topic: "Avanzado",
    question:
      "Con defineProps<Props>() basado en tipos, ¿cómo se declaran valores por defecto?",
    options: [
      "Con la opción default dentro del tipo: defineProps<{ size?: number = 10 }>().",
      "No es posible: los defaults requieren declaración runtime con objetos.",
      "Con withDefaults(defineProps<Props>(), { ... }) o, desde Vue 3.5, con valores por defecto en la desestructuración reactiva de props.",
      "Pasando un segundo argumento a defineProps con los defaults.",
    ],
    answerIndex: 2,
  },
  {
    id: "a13",
    topic: "Avanzado",
    question:
      "¿Cómo se tipa correctamente un template ref que apunta a un componente hijo MyComp para acceder a sus métodos expuestos?",
    options: [
      "const comp = ref<InstanceType<typeof MyComp> | null>(null)",
      "const comp = ref<MyComp | null>(null)",
      "const comp = ref<typeof MyComp | null>(null)",
      "const comp = ref<ComponentPublicInstance<MyComp>>(MyComp)",
    ],
    answerIndex: 0,
  },
  {
    id: "a14",
    topic: "Avanzado",
    question:
      "Dado:\nconst key = Symbol() as InjectionKey<string>;\n¿Qué tipo infiere inject(key) sin valor por defecto?",
    options: [
      "string, porque la InjectionKey garantiza que el valor existe.",
      "string | undefined, porque el componente podría no tener un proveedor; con valor por defecto pasa a ser string.",
      "unknown, porque inject no puede inferir tipos de symbols.",
      "Ref<string>, porque provide siempre envuelve los valores en refs.",
    ],
    answerIndex: 1,
  },
  {
    id: "a15",
    topic: "Avanzado",
    question:
      "¿Cómo se declara un componente genérico (generic component) en un SFC con <script setup>?",
    options: [
      "defineComponent<T>({ setup() { ... } }) dentro del script.",
      "defineGeneric<T>() como primera macro del script setup.",
      "Con el atributo generic: <script setup lang=\"ts\" generic=\"T\">.",
      "No es posible en SFC; los genéricos requieren funciones de render con TSX.",
    ],
    answerIndex: 2,
  },
  {
    id: "a16",
    topic: "Avanzado",
    question:
      "¿Qué ocurre si combinas declaración basada en tipos y declaración runtime a la vez?\ndefineProps<{ a: string }>({ b: Number })",
    options: [
      "Las dos declaraciones se fusionan: el componente acepta a y b.",
      "La declaración runtime tiene prioridad y el tipo se ignora.",
      "La declaración por tipo tiene prioridad y el objeto runtime se ignora silenciosamente.",
      "Error de compilación: defineProps no permite mezclar declaración por tipo y declaración runtime.",
    ],
    answerIndex: 3,
  },
  {
    id: "a17",
    topic: "Avanzado",
    question:
      "En Vue Test Utils, ¿cuál es la diferencia principal entre mount y shallowMount?",
    options: [
      "shallowMount no monta el componente en el DOM, solo lo compila.",
      "shallowMount reemplaza automáticamente todos los componentes hijos por stubs; mount renderiza el árbol completo.",
      "mount ejecuta los hooks de ciclo de vida y shallowMount los omite.",
      "shallowMount solo funciona con componentes de Options API.",
    ],
    answerIndex: 1,
  },
  {
    id: "a18",
    topic: "Avanzado",
    question:
      "¿Para qué sirve flushPromises() en un test con Vitest y Vue Test Utils?",
    options: [
      "Vacía la cola de microtareas resolviendo las promesas pendientes, útil tras peticiones simuladas antes de asertar sobre el DOM.",
      "Cancela todas las promesas en curso para aislar el test.",
      "Reemplaza los timers reales por timers falsos, como vi.useFakeTimers.",
      "Fuerza un re-render síncrono del componente sin esperar promesas.",
    ],
    answerIndex: 0,
  },
  {
    id: "a19",
    topic: "Avanzado",
    question:
      "¿Qué garantiza exactamente await wrapper.trigger(\"click\") en Vue Test Utils?",
    options: [
      "Que todas las promesas del handler (incluido un fetch) hayan resuelto.",
      "Que el evento haya burbujeado hasta el document raíz.",
      "Que el ciclo de actualización del DOM de Vue (nextTick) se haya completado, pero no que hayan resuelto promesas externas como fetch.",
      "Nada: trigger es síncrono y el await es innecesario.",
    ],
    answerIndex: 2,
  },
  {
    id: "a20",
    topic: "Avanzado",
    question:
      "Si un componente hace emit(\"select\", 1) y luego emit(\"select\", 2), ¿qué devuelve wrapper.emitted(\"select\")?",
    options: [
      "[1, 2]: un array plano con los valores emitidos.",
      "{ select: [1, 2] }: un objeto indexado por nombre de evento.",
      "2: solo el último valor emitido.",
      "[[1], [2]]: un array de arrays, donde cada emisión es un array con sus argumentos.",
    ],
    answerIndex: 3,
  },
  {
    id: "a21",
    topic: "Avanzado",
    question:
      "¿Cómo se reemplaza un componente hijo pesado (HeavyChart) por un stub al montar con Vue Test Utils?",
    options: [
      "mount(Comp, { global: { stubs: { HeavyChart: true } } })",
      "mount(Comp, { shallow: { only: [\"HeavyChart\"] } })",
      "mount(Comp, { mocks: { HeavyChart: vi.fn() } })",
      "vi.stub(\"HeavyChart\") antes del mount.",
    ],
    answerIndex: 0,
  },
  {
    id: "a22",
    topic: "Avanzado",
    question:
      "¿Cuál es la forma recomendada de testear un composable que usa onMounted internamente?",
    options: [
      "Llamarlo directamente en el test: los hooks de ciclo de vida se ignoran fuera de un componente sin efectos secundarios.",
      "Mockear onMounted con vi.mock(\"vue\") para que ejecute el callback de inmediato.",
      "Montarlo dentro de un componente de prueba (patrón withSetup), porque onMounted requiere una instancia de componente activa.",
      "Usar shallowMount sobre el propio composable, que Vue Test Utils convierte en componente.",
    ],
    answerIndex: 2,
  },
  {
    id: "a23",
    topic: "Avanzado",
    question: "¿Cuándo y dónde puede usarse useSSRContext()?",
    options: [
      "En cualquier parte del código, tanto en cliente como en servidor.",
      "Solo dentro de setup() durante el renderizado en el servidor; en el cliente no está pensado para usarse (en builds de producción devuelve undefined).",
      "Solo en el cliente, para leer el contexto que el servidor serializó en window.",
      "Únicamente dentro de onServerPrefetch, nunca directamente en setup().",
    ],
    answerIndex: 1,
  },
  {
    id: "a24",
    topic: "Avanzado",
    question:
      "¿Cuál de estas causas de hydration mismatch es la más sutil porque el template parece correcto?",
    options: [
      "Usar Math.random() directamente en el template.",
      "Renderizar new Date().toLocaleString() en servidor y cliente.",
      "Leer window.innerWidth durante el setup inicial.",
      "HTML inválido como un <div> dentro de un <p>: el navegador corrige el markup y la estructura del DOM ya no coincide con la del virtual DOM.",
    ],
    answerIndex: 3,
  },
  {
    id: "a25",
    topic: "Avanzado",
    question: "¿Cómo se comporta onServerPrefetch durante el SSR?",
    options: [
      "El servidor espera (await) la promesa retornada antes de serializar el HTML del componente; en el cliente el hook no se ejecuta.",
      "Se ejecuta en paralelo al render sin bloquearlo; los datos llegan por streaming.",
      "Se ejecuta tanto en servidor como en cliente para mantener los datos sincronizados.",
      "Solo precarga assets estáticos (JS/CSS), no datos.",
    ],
    answerIndex: 0,
  },
  {
    id: "a26",
    topic: "Avanzado",
    question: "En Nuxt 3/4, ¿cuál es la relación real entre useFetch y useAsyncData?",
    options: [
      "useFetch corre solo en el cliente y useAsyncData solo en el servidor.",
      "Son APIs independientes: useFetch usa axios y useAsyncData usa $fetch.",
      "useFetch(url) es esencialmente azúcar sobre useAsyncData(url, () => $fetch(url)), con la key generada automáticamente a partir de la URL.",
      "useAsyncData está deprecado en Nuxt 4 a favor de useFetch.",
    ],
    answerIndex: 2,
  },
  {
    id: "a27",
    topic: "Avanzado",
    question: "¿Qué describe mejor el universal rendering de Nuxt?",
    options: [
      "El servidor renderiza todo y el cliente solo recibe HTML estático sin JavaScript.",
      "Cada ruta se pre-renderiza en build time como en un generador estático puro.",
      "El cliente renderiza todo y el servidor solo sirve el index.html vacío.",
      "El servidor genera el HTML de la primera carga y el cliente lo hidrata, ejecutando el mismo código de la app en ambos entornos.",
    ],
    answerIndex: 3,
  },
  {
    id: "a28",
    topic: "Avanzado",
    question:
      "En Vue 3.5, ¿para qué sirve el atributo data-allow-mismatch en un elemento?",
    options: [
      "Desactiva la hidratación de ese elemento y lo deja como HTML estático.",
      "Suprime la advertencia de hydration mismatch para ese elemento, opcionalmente limitada a un tipo (text, class, style, attribute).",
      "Obliga a Vue a re-renderizar el elemento en el cliente descartando el HTML del servidor.",
      "Permite que el elemento tenga HTML inválido sin que el navegador lo corrija.",
    ],
    answerIndex: 1,
  },
  {
    id: "a29",
    topic: "Avanzado",
    question:
      "¿Cuál es el riesgo principal de <div v-html=\"comentarioDelUsuario\"></div>?",
    options: [
      "XSS: el HTML se inserta sin sanitizar, permitiendo inyección de scripts; v-html solo debe usarse con contenido confiable o sanitizado.",
      "Pérdida de rendimiento, porque v-html fuerza un re-render completo del componente.",
      "Ninguno: Vue escapa automáticamente el contenido de v-html.",
      "Romper el SSR, porque v-html no funciona en el servidor.",
    ],
    answerIndex: 0,
  },
  {
    id: "a30",
    topic: "Avanzado",
    question:
      "Si el string pasado a v-html contiene sintaxis de template de Vue, como \"<span>{{ user.name }}</span>\", ¿qué se renderiza?",
    options: [
      "El span con el valor interpolado de user.name.",
      "Nada: Vue bloquea el string por contener sintaxis de template.",
      "El texto literal {{ user.name }} dentro del span: v-html inserta HTML plano y no compila templates ni procesa bindings.",
      "Un error de compilación del SFC.",
    ],
    answerIndex: 2,
  },
  {
    id: "a31",
    topic: "Avanzado",
    question:
      "¿Cuál es el trade-off real entre v-if y v-show para un panel que se alterna con mucha frecuencia?",
    options: [
      "v-if es siempre preferible porque libera memoria al ocultar.",
      "Son equivalentes en rendimiento; la diferencia es solo sintáctica.",
      "v-show es preferible solo si el panel contiene formularios.",
      "v-show tiene mayor coste inicial (siempre renderiza) pero alternar solo cambia display CSS; v-if es perezoso pero destruye y recrea el subárbol en cada alternancia.",
    ],
    answerIndex: 3,
  },
  {
    id: "a32",
    topic: "Avanzado",
    question:
      "En Vue 3, ¿qué ocurre con este template?\n<li v-for=\"todo in todos\" v-if=\"!todo.done\">{{ todo.text }}</li>",
    options: [
      "Falla: en Vue 3 v-if tiene mayor prioridad que v-for y se evalúa antes, por lo que no tiene acceso a la variable todo.",
      "Funciona: v-for tiene mayor prioridad, igual que en Vue 2, y filtra los completados.",
      "Funciona, pero Vue muestra una advertencia de rendimiento y lo permite.",
      "Renderiza la lista completa ignorando el v-if.",
    ],
    answerIndex: 0,
  },
  {
    id: "a33",
    topic: "Avanzado",
    question: "¿Qué sucede si combinas los modificadores .passive y .prevent en el mismo evento?",
    options: [
      ".prevent se aplica primero y luego el listener pasa a modo pasivo.",
      ".prevent se ignora y Vue emite una advertencia: passive promete al navegador que no se llamará preventDefault.",
      ".passive se ignora silenciosamente y el evento se previene con normalidad.",
      "El compilador de templates lanza un error y no genera el build.",
    ],
    answerIndex: 1,
  },
  {
    id: "a34",
    topic: "Avanzado",
    question:
      "Con @click.ctrl.exact=\"fn\", ¿en qué caso se ejecuta fn?",
    options: [
      "Con cualquier combinación que incluya Ctrl, por ejemplo Ctrl+Shift+click.",
      "Solo con click sin ningún modificador presionado.",
      "Solo cuando Ctrl es el único modificador presionado durante el click; sin .exact también dispararía con Ctrl+Shift, etc.",
      "Con click izquierdo o derecho mientras Ctrl esté presionado, ignorando otros modificadores.",
    ],
    answerIndex: 2,
  },
  {
    id: "a35",
    topic: "Avanzado",
    question:
      "Dado const state = reactive({ count: 0 }), ¿qué ocurre con:\nwatch(state.count, (v) => console.log(v))",
    options: [
      "Funciona: reactive propaga la reactividad a sus propiedades primitivas.",
      "Funciona, pero solo dispara una vez en el primer cambio.",
      "Lanza un error fatal en producción.",
      "No funciona y Vue advierte: se está pasando un number plano; la fuente debe ser un getter, () => state.count.",
    ],
    answerIndex: 3,
  },
  {
    id: "a36",
    topic: "Avanzado",
    question:
      "¿Cuál es la diferencia entre @click.prevent.self y @click.self.prevent?",
    options: [
      "Ninguna: los modificadores son conmutativos y el resultado es idéntico.",
      "El orden importa: .prevent.self previene el default de todos los clicks (incluidos los de hijos que burbujean); .self.prevent solo lo previene cuando el click ocurre en el propio elemento.",
      ".self.prevent es inválido: .self debe ir siempre al final de la cadena.",
      ".prevent.self detiene además la propagación, mientras que .self.prevent no.",
    ],
    answerIndex: 1,
  },
  {
    id: "a37",
    topic: "Avanzado",
    question: "¿Puede usarse v-show sobre un elemento <template>?",
    options: [
      "No: v-show no soporta <template> porque necesita un elemento real al que aplicar display: none.",
      "Sí, igual que v-if: Vue aplica el display a cada nodo raíz del template.",
      "Sí, pero solo si el template tiene un único hijo.",
      "Solo en modo SSR, donde el display se serializa como atributo.",
    ],
    answerIndex: 0,
  },
  {
    id: "a38",
    topic: "Avanzado",
    question:
      "Cuando se usa la opción setup() dentro de un componente de Options API, ¿qué valor tiene this dentro de setup?",
    options: [
      "La instancia del componente, igual que en methods.",
      "Un proxy parcial con acceso solo a props y emit.",
      "undefined: setup se ejecuta antes de crear la instancia pública del componente y no debe usarse this dentro de él.",
      "El objeto de opciones del componente.",
    ],
    answerIndex: 2,
  },
  {
    id: "a39",
    topic: "Avanzado",
    question:
      "Al mezclar Composition API y Options API en un mismo componente, ¿cuándo se ejecuta setup() respecto a los hooks de Options API?",
    options: [
      "Después de created, para poder leer data y computed.",
      "Entre beforeCreate y created, sin acceso a props.",
      "En paralelo a beforeCreate, sin orden garantizado.",
      "Antes que todos los hooks de Options API, incluso antes de beforeCreate.",
    ],
    answerIndex: 3,
  },
  {
    id: "a40",
    topic: "Avanzado",
    question:
      "¿Cuál es la principal desventaja de los mixins que los composables resuelven?",
    options: [
      "Colisiones de nombres y origen opaco: con varios mixins no es evidente de dónde viene cada propiedad; los composables hacen el origen explícito con la desestructuración del retorno.",
      "Los mixins no pueden contener hooks de ciclo de vida.",
      "Los mixins solo funcionan en Vue 2 y fueron eliminados de Vue 3.",
      "Los mixins no permiten reutilizar lógica con estado, solo métodos.",
    ],
    answerIndex: 0,
  },
  {
    id: "a41",
    topic: "Avanzado",
    question:
      "¿Pueden los methods y computed de Options API acceder a lo que retorna setup() del mismo componente?",
    options: [
      "No: setup vive en un scope aislado e inaccesible desde Options API.",
      "Sí: las propiedades retornadas por setup() se exponen en this y son accesibles desde methods, computed y el resto de opciones.",
      "Solo si se registran manualmente con expose().",
      "Solo las refs, pero no las funciones retornadas.",
    ],
    answerIndex: 1,
  },
  {
    id: "a42",
    topic: "Avanzado",
    question:
      "defineModel(), estable desde Vue 3.4, ¿qué retorna y cómo se comporta?",
    options: [
      "Un computed de solo lectura sincronizado con el prop modelValue.",
      "Un objeto { value, update } para leer y emitir manualmente.",
      "Un ref que se sincroniza con el v-model del padre: leerlo devuelve el valor del prop y asignarle un valor emite update:modelValue.",
      "Una función que registra el prop modelValue sin crear estado.",
    ],
    answerIndex: 2,
  },
  {
    id: "a43",
    topic: "Avanzado",
    question:
      "Si un componente usa const model = defineModel() pero el padre no le pasa v-model ni el prop correspondiente, ¿qué ocurre al asignar model.value?",
    options: [
      "Funciona como estado local: defineModel mantiene un valor interno cuando el padre no enlaza el prop.",
      "Lanza una advertencia y la asignación se descarta.",
      "model.value queda permanentemente en undefined porque no hay prop que sincronizar.",
      "Se produce un error en runtime: defineModel requiere un v-model obligatorio.",
    ],
    answerIndex: 0,
  },
  {
    id: "a44",
    topic: "Avanzado",
    question:
      "¿Qué ventaja aporta useTemplateRef(\"input\") (Vue 3.5) frente al patrón clásico de ref() con el mismo nombre que el atributo ref?",
    options: [
      "Devuelve el elemento de forma síncrona antes del montaje.",
      "Hace el ref reactivo en profundidad, cosa que ref() no logra con elementos DOM.",
      "Evita por completo declarar el atributo ref en el template.",
      "Permite ids de ref dinámicos y deja explícito que se trata de un template ref, retornando un ref de solo lectura que Vue rellena al montar.",
    ],
    answerIndex: 3,
  },
  {
    id: "a45",
    topic: "Avanzado",
    question: "¿Qué problema resuelve useId() introducido en Vue 3.5?",
    options: [
      "Genera UUIDs criptográficamente seguros para keys de v-for.",
      "Genera ids únicos y estables por aplicación, consistentes entre servidor y cliente, evitando hydration mismatches en atributos como id/for/aria-*.",
      "Asigna un id global incremental compartido entre todas las apps de la página.",
      "Reemplaza las keys de v-for haciendo opcional el atributo key.",
    ],
    answerIndex: 1,
  },
  {
    id: "a46",
    topic: "Avanzado",
    question:
      "Con props desestructuradas reactivas (Vue 3.5):\nconst { count } = defineProps<{ count: number }>();\nwatch(count, cb);\n¿Qué ocurre?",
    options: [
      "Funciona: la desestructuración reactiva convierte count en un ref observable.",
      "Funciona, pero el watcher solo dispara en el primer cambio.",
      "No funciona y Vue advierte: count se compila a props.count y se pasa un valor plano; hay que envolverlo en un getter, watch(() => count, cb).",
      "Lanza un error de compilación del SFC.",
    ],
    answerIndex: 2,
  },
  {
    id: "a47",
    topic: "Avanzado",
    question: "¿Qué es Vapor mode en el contexto de Vue (3.6)?",
    options: [
      "Una estrategia de compilación alternativa y opcional que genera código de manipulación directa del DOM sin virtual DOM, reduciendo memoria y mejorando el rendimiento.",
      "Un modo de servidor que transmite el HTML por streaming progresivo.",
      "Un modo de desarrollo que desactiva las advertencias para acelerar HMR.",
      "El nuevo nombre del modo de compatibilidad con Vue 2.",
    ],
    answerIndex: 0,
  },
  {
    id: "a48",
    topic: "Avanzado",
    question:
      "Desde Vue 3.4, ¿qué significa la forma abreviada de v-bind con el mismo nombre?\n<img :src alt=\"foto\" />",
    options: [
      "Enlaza src a una cadena vacía, equivalente a :src=\"''\".",
      "Marca src como atributo booleano presente.",
      "Es un error de sintaxis: v-bind siempre requiere un valor.",
      ":src equivale a :src=\"src\": enlaza el atributo a la variable del mismo nombre disponible en el scope.",
    ],
    answerIndex: 3,
  },
  {
    id: "a49",
    topic: "Avanzado",
    question:
      "¿Qué hace onWatcherCleanup() (Vue 3.5) y qué restricción tiene?",
    options: [
      "Detiene definitivamente el watcher actual; puede llamarse desde cualquier callback asíncrono.",
      "Registra un callback de limpieza (p. ej. abortar un fetch) que corre antes de la siguiente ejecución del watcher o al detenerlo; debe llamarse de forma síncrona dentro de la ejecución del watcher.",
      "Limpia todos los watchers del componente al desmontarse, sin restricciones de uso.",
      "Es un alias de onScopeDispose y solo funciona dentro de effectScope.",
    ],
    answerIndex: 1,
  },
  {
    id: "a50",
    topic: "Avanzado",
    question:
      "¿Cómo se accede a los modificadores de un v-model (p. ej. v-model.trim) dentro del hijo usando defineModel?",
    options: [
      "model.modifiers.trim, leyéndolos como propiedad del ref retornado.",
      "Con defineModelModifiers() como macro adicional.",
      "Por el prop implícito modelModifiers declarado manualmente en defineProps.",
      "Desestructurando en tupla: const [model, modifiers] = defineModel(), donde modifiers expone los modificadores aplicados.",
    ],
    answerIndex: 3,
  },
];
