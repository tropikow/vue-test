import type { Question } from "../types";

export const componentQuestions: Question[] = [
  {
    id: "c1",
    topic: "Componentes",
    question:
      "En Vue 3.5, ¿qué ocurre al desestructurar props con const { count } = defineProps<{ count: number }>()?",
    options: [
      "Se pierde la reactividad porque la desestructuración copia el valor primitivo",
      "Se mantiene la reactividad solo si se usa toRefs() sobre el resultado",
      "Se mantiene la reactividad porque el compilador transforma cada acceso a count en props.count",
      "Lanza un error de compilación: defineProps no puede desestructurarse",
    ],
    answerIndex: 2,
  },
  {
    id: "c2",
    topic: "Componentes",
    question:
      "Con desestructuración reactiva de props en 3.5:\nconst { count } = defineProps<{ count: number }>()\n¿Cómo se observa correctamente count con watch?",
    options: [
      "Envolviéndola en un getter: watch(() => count, cb), porque pasarla directamente pasa un valor plano",
      "Pasándola directamente: watch(count, cb), ya que el compilador la convierte en ref",
      "Usando watch(toRef(count), cb) para restaurar la reactividad",
      "No se puede observar; hay que usar watchEffect obligatoriamente",
    ],
    answerIndex: 0,
  },
  {
    id: "c3",
    topic: "Componentes",
    question:
      "En Vue 3.5, ¿cuál es la forma recomendada de declarar valores por defecto en props tipadas con TypeScript?",
    options: [
      "Usar siempre withDefaults(defineProps<Props>(), {...}), ya que es la única forma soportada",
      "Pasar un segundo argumento a defineProps con los defaults",
      "Declarar default dentro de una interfaz con el modificador ?=",
      "Usar valores por defecto nativos de JavaScript en la desestructuración: const { msg = 'hola' } = defineProps<Props>()",
    ],
    answerIndex: 3,
  },
  {
    id: "c4",
    topic: "Componentes",
    question:
      "Desde Vue 3.4, ¿qué argumentos recibe la función validator de una prop?",
    options: [
      "Solo el valor de la prop a validar",
      "El valor de la prop y el objeto completo de props que recibirá el componente",
      "El valor de la prop y la instancia del componente",
      "El valor de la prop y el valor anterior de la misma prop",
    ],
    answerIndex: 1,
  },
  {
    id: "c5",
    topic: "Componentes",
    question:
      "Si un componente declara una prop con required: true y el padre no la pasa, ¿qué sucede en Vue 3?",
    options: [
      "Se lanza una excepción y el componente no se renderiza",
      "Se emite una advertencia en consola en desarrollo y el render continúa con la prop en undefined",
      "Vue asigna automáticamente el valor por defecto del tipo declarado (0, '', false)",
      "El componente se renderiza pero queda marcado como inválido y bloquea la hidratación en SSR",
    ],
    answerIndex: 1,
  },
  {
    id: "c6",
    topic: "Componentes",
    question:
      "Un componente declara: disabled: { type: [String, Boolean] }. El padre escribe <MyComp disabled />. ¿Qué valor recibe la prop?",
    options: [
      "true, porque el casting de Boolean siempre aplica si Boolean está entre los tipos",
      "undefined, porque no se pasó valor explícito",
      "La cadena vacía '', porque el casting a true solo aplica cuando Boolean aparece antes que String en el array de tipos",
      "Lanza una advertencia de tipo ambiguo y descarta la prop",
    ],
    answerIndex: 2,
  },
  {
    id: "c7",
    topic: "Componentes",
    question:
      "Con defineEmits({ submit: (payload) => payload != null }), si la función de validación devuelve false al emitir, ¿qué ocurre?",
    options: [
      "Se muestra una advertencia en consola, pero el evento se emite de todas formas",
      "El evento no se emite y el listener del padre nunca se ejecuta",
      "Se lanza una excepción que puede capturarse con onErrorCaptured",
      "El evento se emite con payload normalizado a null",
    ],
    answerIndex: 0,
  },
  {
    id: "c8",
    topic: "Componentes",
    question:
      "¿Cuál es la sintaxis abreviada introducida en Vue 3.3 para tipar emits con TypeScript?",
    options: [
      "defineEmits<('change' | 'update')[]>()",
      "defineEmits<{ (e: 'change'): void }[]>()",
      "defineEmits({ change: Number })",
      "defineEmits<{ change: [id: number] }>() usando tuplas etiquetadas como payload",
    ],
    answerIndex: 3,
  },
  {
    id: "c9",
    topic: "Componentes",
    question: "¿Qué devuelve exactamente defineModel() en un componente hijo?",
    options: [
      "Un computed de solo lectura sincronizado con la prop modelValue",
      "Un ref escribible: leerlo refleja la prop modelValue y asignarle un valor emite update:modelValue al padre",
      "Un objeto { value, update } donde update debe llamarse manualmente",
      "Una reactive con las claves value y modifiers",
    ],
    answerIndex: 1,
  },
  {
    id: "c10",
    topic: "Componentes",
    question:
      "Hijo: const model = defineModel({ default: 1 }). El padre usa <Child v-model=\"count\" /> con count = ref(undefined). ¿Cuál es el riesgo documentado?",
    options: [
      "Desincronización: el hijo verá 1 por el default, pero count en el padre seguirá siendo undefined hasta que el hijo emita",
      "Vue lanza un error porque default no es válido en defineModel",
      "El padre recibe automáticamente 1 porque defineModel emite el default al montarse",
      "No hay riesgo: defineModel sincroniza el default en ambas direcciones",
    ],
    answerIndex: 0,
  },
  {
    id: "c11",
    topic: "Componentes",
    question:
      "Para soportar <UserName v-model:first-name=\"first\" v-model:last-name=\"last\" /> en el hijo con la API de 3.4+, se debe usar:",
    options: [
      "defineModel({ names: ['firstName', 'lastName'] })",
      "defineProps(['firstName', 'lastName']) y emitir input:firstName / input:lastName",
      "const firstName = defineModel('firstName') y const lastName = defineModel('lastName')",
      "defineModels(['firstName', 'lastName']) que devuelve un array de refs",
    ],
    answerIndex: 2,
  },
  {
    id: "c12",
    topic: "Componentes",
    question:
      "El padre usa <MyInput v-model.capitalize=\"text\" />. ¿Cómo accede el hijo al modificador con defineModel?",
    options: [
      "const model = defineModel(); model.modifiers.capitalize",
      "const model = defineModel({ modifiers: true })",
      "Inyectando la prop especial modelModifiers con defineProps, única forma posible",
      "Desestructurando: const [model, modifiers] = defineModel(); modifiers.capitalize",
    ],
    answerIndex: 3,
  },
  {
    id: "c13",
    topic: "Componentes",
    question:
      "Un padre obtiene la ref de un hijo escrito con <script setup> e intenta llamar childRef.value.reset(). ¿Por qué puede fallar?",
    options: [
      "Porque las refs de componente solo exponen el elemento DOM raíz",
      "Porque los componentes con <script setup> están cerrados por defecto y solo exponen lo declarado en defineExpose",
      "Porque reset debe declararse en methods para ser accesible desde fuera",
      "Porque childRef.value es null hasta el siguiente nextTick incluso después del mount",
    ],
    answerIndex: 1,
  },
  {
    id: "c14",
    topic: "Componentes",
    question:
      "Dentro de <script setup>, ¿cuál es la forma correcta (3.3+) de establecer inheritAttrs: false?",
    options: [
      "defineOptions({ inheritAttrs: false })",
      "export default { inheritAttrs: false } en el mismo bloque <script setup>",
      "defineProps({ inheritAttrs: false })",
      "useAttrs({ inherit: false })",
    ],
    answerIndex: 0,
  },
  {
    id: "c15",
    topic: "Componentes",
    question: "¿Qué efecto tiene defineSlots<{...}>() en tiempo de ejecución?",
    options: [
      "Registra los slots para que $slots los exponga tipados",
      "Valida en dev que el padre pase los slots declarados y advierte si faltan",
      "Ninguno: solo aporta verificación de tipos al compilador/IDE, sin comportamiento en runtime",
      "Convierte los slots declarados en scoped slots automáticamente",
    ],
    answerIndex: 2,
  },
  {
    id: "c16",
    topic: "Componentes",
    question:
      "Hijo: <slot>Enviar</slot>. Padre: <SubmitButton></SubmitButton>. ¿Qué se renderiza?",
    options: [
      "Nada, porque el padre no pasó contenido",
      "'Enviar', porque el contenido dentro de <slot> es el fallback cuando el padre no provee contenido",
      "Una advertencia en dev por slot sin contenido",
      "'Enviar' solo si el slot se llama default explícitamente con name=\"default\"",
    ],
    answerIndex: 1,
  },
  {
    id: "c17",
    topic: "Componentes",
    question:
      "El hijo renderiza <slot :item=\"item\" :index=\"i\" />. ¿Cómo accede el padre a esos datos?",
    options: [
      "Con una ref al hijo: childRef.value.item",
      "Con $slots.default.item dentro del template del padre",
      "Inyectándolos con inject('item'), ya que los slots usan provide internamente",
      "Con v-slot=\"slotProps\" en el componente y leyendo slotProps.item y slotProps.index",
    ],
    answerIndex: 3,
  },
  {
    id: "c18",
    topic: "Componentes",
    question:
      "¿Cuál es la sintaxis abreviada correcta para consumir un scoped slot con nombre 'header'?",
    options: [
      "<template #header=\"headerProps\">...</template>",
      "<template @header=\"headerProps\">...</template>",
      "<template :header=\"headerProps\">...</template>",
      "<template v-slot.header=\"headerProps\">...</template>",
    ],
    answerIndex: 0,
  },
  {
    id: "c19",
    topic: "Componentes",
    question: "¿Dónde puede colocarse la directiva v-slot?",
    options: [
      "En cualquier elemento HTML hijo del componente",
      "Solo en <template>, sin excepciones",
      "En un <template> o directamente en la etiqueta del componente, esto último solo cuando se usa únicamente el slot por defecto",
      "En <template> o en <slot>, indistintamente",
    ],
    answerIndex: 2,
  },
  {
    id: "c20",
    topic: "Componentes",
    question:
      "En una render function, ¿cómo se renderiza el contenido del slot por defecto recibido por el componente?",
    options: [
      "Interpolando this.$slots.default directamente como vnode",
      "Invocándolo como función: slots.default() devuelve un array de vnodes",
      "Usando h('slot') que resuelve el slot por nombre",
      "Accediendo a slots.default.children, que contiene los vnodes",
    ],
    answerIndex: 1,
  },
  {
    id: "c21",
    topic: "Componentes",
    question:
      "¿Cuál es el patrón recomendado en TypeScript para tipar provide/inject de forma segura?",
    options: [
      "Usar strings como claves y castear el resultado de inject con as",
      "Declarar la clave en defineProps para que herede el tipo",
      "Usar inject<T>('clave') confiando en la inferencia del genérico",
      "Crear la clave como const key: InjectionKey<T> = Symbol() y usarla en provide(key, valor) e inject(key)",
    ],
    answerIndex: 3,
  },
  {
    id: "c22",
    topic: "Componentes",
    question:
      "Para que inject trate una función como factory del valor por defecto (y no como el valor mismo), se escribe:",
    options: [
      "inject('key', () => new Map(), true)",
      "inject('key', { factory: () => new Map() })",
      "inject('key', new Map(), { lazy: true })",
      "injectFactory('key', () => new Map())",
    ],
    answerIndex: 0,
  },
  {
    id: "c23",
    topic: "Componentes",
    question:
      "Un ancestro hace provide('config', config) donde config es un ref. ¿Qué es cierto sobre los descendientes que lo inyectan?",
    options: [
      "Reciben una copia plana del valor en el momento de la inyección",
      "Reciben el valor desenvuelto (unwrapped) y pierden la conexión reactiva",
      "Reciben el mismo ref y la conexión reactiva se mantiene; se recomienda proveer readonly(config) para evitar mutaciones desde el consumidor",
      "Reciben un computed derivado, de solo lectura por defecto",
    ],
    answerIndex: 2,
  },
  {
    id: "c24",
    topic: "Componentes",
    question: "¿Cuándo es válido llamar a inject()?",
    options: [
      "En cualquier momento del ciclo de vida, incluido dentro de un callback de evento",
      "Solo de forma síncrona durante setup() / <script setup> (o dentro de funciones que se ejecutan en ese contexto, como composables)",
      "Solo después de onMounted, cuando el árbol de providers ya existe",
      "Solo en componentes hijos directos del que hace provide",
    ],
    answerIndex: 1,
  },
  {
    id: "c25",
    topic: "Componentes",
    question:
      "Sobre el objeto devuelto por useAttrs() en <script setup>, ¿qué afirmación es correcta?",
    options: [
      "Siempre refleja los attrs más recientes, pero no es reactivo: no se pueden observar sus cambios con watch; para reaccionar a ellos se usa onUpdated",
      "Es una reactive profunda: watch(attrs.class, cb) funciona directamente",
      "Es un ref que debe leerse con .value para obtener los attrs",
      "Se congela tras el primer render y nunca cambia",
    ],
    answerIndex: 0,
  },
  {
    id: "c26",
    topic: "Componentes",
    question:
      "Un componente tiene varios nodos raíz y el padre le pasa class=\"btn\". ¿Qué ocurre con el fallthrough de atributos?",
    options: [
      "La clase se aplica al primer nodo raíz por defecto",
      "La clase se aplica a todos los nodos raíz",
      "Vue fusiona los nodos raíz en un fragment con la clase aplicada al wrapper",
      "No hay fallthrough automático; Vue advierte en runtime salvo que algún elemento reciba v-bind=\"$attrs\" explícitamente",
    ],
    answerIndex: 3,
  },
  {
    id: "c27",
    topic: "Componentes",
    question: "¿Cuál es el propósito principal de useId() (Vue 3.5)?",
    options: [
      "Generar UUIDs criptográficamente seguros para claves de listas",
      "Identificar de forma única cada instancia de componente para KeepAlive",
      "Generar IDs únicos por aplicación que son estables entre servidor y cliente, evitando mismatches de hidratación en SSR (útil para atributos de accesibilidad y formularios)",
      "Crear claves de inyección únicas sin necesidad de Symbol",
    ],
    answerIndex: 2,
  },
  {
    id: "c28",
    topic: "Componentes",
    question:
      "¿Cuál es el patrón típico para que los attrs del padre caigan en un elemento interno (no en la raíz) de un componente?",
    options: [
      "Usar attrs.apply(el) dentro de onMounted",
      "Declarar inheritAttrs: false (con defineOptions) y aplicar v-bind=\"$attrs\" en el elemento interno deseado",
      "Envolver el elemento interno en <slot v-bind=\"$attrs\">",
      "Declarar cada atributo esperado como prop y repasarlo manualmente",
    ],
    answerIndex: 1,
  },
  {
    id: "c29",
    topic: "Componentes",
    question:
      "En defineAsyncComponent con loadingComponent, ¿cuál es el valor por defecto de la opción delay y para qué sirve?",
    options: [
      "200 ms: espera antes de mostrar el loadingComponent para evitar parpadeos cuando la carga es rápida",
      "0 ms: el loadingComponent se muestra de inmediato salvo que se indique lo contrario",
      "3000 ms: tiempo máximo de carga antes de mostrar errorComponent",
      "1000 ms: intervalo de reintento de la carga del componente",
    ],
    answerIndex: 0,
  },
  {
    id: "c30",
    topic: "Componentes",
    question:
      "Un componente creado con defineAsyncComponent({ loader, loadingComponent, errorComponent }) se renderiza dentro de un <Suspense> ancestro. ¿Qué ocurre con sus opciones de carga?",
    options: [
      "loadingComponent se muestra primero y luego el fallback de Suspense",
      "Suspense lanza una advertencia por conflicto de estados de carga",
      "Las opciones tienen prioridad sobre Suspense, que queda inerte",
      "El componente se trata como dependencia async de Suspense: su loadingComponent, delay, etc. se ignoran y el estado de carga lo controla Suspense (salvo suspensible: false)",
    ],
    answerIndex: 3,
  },
  {
    id: "c31",
    topic: "Componentes",
    question:
      "¿Qué novedad de Vue 3.5 permite controlar cuándo se hidrata un componente asíncrono en SSR?",
    options: [
      "La opción ssr: 'lazy' en defineComponent",
      "La opción hydrate de defineAsyncComponent con estrategias como hydrateOnVisible() o hydrateOnIdle()",
      "El atributo defer en la etiqueta del componente",
      "La directiva v-hydrate con modificadores .visible e .idle",
    ],
    answerIndex: 1,
  },
  {
    id: "c32",
    topic: "Componentes",
    question:
      "<Teleport to=\"#late-target\"> apunta a un contenedor que la propia app renderiza más abajo en el árbol. ¿Qué ofrece Vue 3.5 para este caso?",
    options: [
      "Nada: el target debe existir en el DOM antes de montar el Teleport, sin excepciones",
      "La opción retry, que reintenta localizar el target cada tick",
      "La prop defer, que pospone la resolución del target hasta que el resto de la aplicación se haya montado",
      "Usar to como función que devuelve una promesa del elemento",
    ],
    answerIndex: 2,
  },
  {
    id: "c33",
    topic: "Componentes",
    question: "¿Qué hace la prop disabled en <Teleport disabled to=\"body\">?",
    options: [
      "Renderiza el contenido en su lugar original (sin teletransportarlo), pudiendo alternarse dinámicamente moviendo los nodos DOM reales",
      "Desmonta el contenido hasta que disabled vuelva a ser false",
      "Renderiza el contenido en el target pero con pointer-events: none",
      "Oculta el contenido con v-show en el target",
    ],
    answerIndex: 0,
  },
  {
    id: "c34",
    topic: "Componentes",
    question:
      "Un componente dentro de <Teleport to=\"body\"> usa inject. ¿De dónde resuelve la inyección?",
    options: [
      "De los providers registrados en app.provide únicamente, porque el DOM cuelga de body",
      "Falla: Teleport rompe la cadena de provide/inject",
      "Del componente más cercano en el DOM físico donde aterrizó el contenido",
      "De su cadena de padres lógica en el árbol de componentes: Teleport solo mueve el DOM, no altera la jerarquía lógica (props, inject, eventos)",
    ],
    answerIndex: 3,
  },
  {
    id: "c35",
    topic: "Componentes",
    question: "¿Qué slots y eventos expone <Suspense>?",
    options: [
      "Slots #default y #loading; eventos load y error",
      "Slots #default y #fallback; eventos pending, resolve y fallback",
      "Slots #async y #sync; eventos start y end",
      "Solo slot #default; el fallback se pasa como prop fallback",
    ],
    answerIndex: 1,
  },
  {
    id: "c36",
    topic: "Componentes",
    question: "¿Qué tipos de dependencias asíncronas puede esperar <Suspense>?",
    options: [
      "Solo componentes creados con defineAsyncComponent",
      "Cualquier promesa creada en cualquier hook del ciclo de vida",
      "Componentes con setup() asíncrono (incluido top-level await en <script setup>) y componentes asíncronos (defineAsyncComponent)",
      "Solo peticiones hechas con el composable useFetch oficial",
    ],
    answerIndex: 2,
  },
  {
    id: "c37",
    topic: "Componentes",
    question:
      "Si el setup asíncrono de un componente dentro de <Suspense> rechaza (throw), ¿cómo se maneja el error?",
    options: [
      "Suspense no lo maneja por sí mismo: debe capturarse con onErrorCaptured/errorCaptured en un componente ancestro (o el handler global)",
      "Suspense renderiza automáticamente el slot #fallback de forma permanente",
      "Suspense emite el evento error con el motivo del rechazo",
      "Suspense reintenta la resolución una vez antes de propagar",
    ],
    answerIndex: 0,
  },
  {
    id: "c38",
    topic: "Componentes",
    question:
      "¿Contra qué se comparan los valores de include/exclude de <KeepAlive>?",
    options: [
      "Contra la ruta del archivo .vue del componente",
      "Contra el valor de la prop key del componente",
      "Contra la opción name del componente; en SFC con <script setup> el nombre se infiere automáticamente del nombre del archivo",
      "Contra el nombre de registro usado en components: {} del padre, exclusivamente",
    ],
    answerIndex: 2,
  },
  {
    id: "c39",
    topic: "Componentes",
    question:
      "<KeepAlive :max=\"3\"> ya cachea 3 instancias y se activa una cuarta. ¿Cuál se destruye?",
    options: [
      "La cuarta: max impide cachear nuevas instancias hasta liberar espacio",
      "La primera que se creó, en orden FIFO estricto",
      "Una aleatoria entre las inactivas",
      "La instancia accedida hace más tiempo (comportamiento LRU)",
    ],
    answerIndex: 3,
  },
  {
    id: "c40",
    topic: "Componentes",
    question:
      "Sobre onActivated y onDeactivated en un componente dentro de <KeepAlive>, ¿qué afirmación es correcta?",
    options: [
      "Solo se invocan a partir de la segunda activación; el primer render usa onMounted en su lugar",
      "onActivated también se invoca en el montaje inicial y onDeactivated también en el desmontaje, además de en cada activación/desactivación del caché",
      "Sustituyen por completo a onMounted/onUnmounted, que dejan de dispararse dentro de KeepAlive",
      "Solo se invocan si el componente declara la opción name",
    ],
    answerIndex: 1,
  },
  {
    id: "c41",
    topic: "Componentes",
    question:
      "Con <Transition> sin prop name, ¿qué clases aplica Vue durante la entrada?",
    options: [
      "v-enter-from, v-enter-active y v-enter-to",
      "enter, enter-active y enter-to",
      "transition-enter, transition-active y transition-to",
      "v-enter, v-enter-active y v-enter-to (igual que en Vue 2)",
    ],
    answerIndex: 0,
  },
  {
    id: "c42",
    topic: "Componentes",
    question:
      "Al alternar dos elementos dentro de <Transition mode=\"out-in\">, ¿cuál es la secuencia?",
    options: [
      "Ambos elementos animan a la vez, superpuestos en el DOM",
      "El nuevo elemento entra primero y, al terminar, sale el actual",
      "El nuevo entra mientras el actual permanece estático y luego desaparece sin animación",
      "El elemento actual ejecuta su transición de salida completa y solo después el nuevo ejecuta la de entrada",
    ],
    answerIndex: 3,
  },
  {
    id: "c43",
    topic: "Componentes",
    question:
      "¿Qué afirmación sobre <TransitionGroup> en Vue 3 es correcta?",
    options: [
      "Renderiza un <span> contenedor por defecto, como en Vue 2",
      "No renderiza ningún elemento contenedor por defecto (se puede indicar uno con la prop tag) y cada hijo debe tener una key única",
      "Solo admite hijos que sean elementos nativos, nunca componentes",
      "Las transiciones de movimiento requieren registrar manualmente la clase via move-class, sin valor por defecto",
    ],
    answerIndex: 1,
  },
  {
    id: "c44",
    topic: "Componentes",
    question: "¿Qué valores acepta la prop is de <component :is=\"...\">?",
    options: [
      "Solo strings con el nombre de un componente registrado globalmente",
      "Solo el objeto de definición del componente importado",
      "El nombre (string) de un componente registrado, el objeto/función de definición de un componente, o el nombre de un elemento HTML nativo",
      "Una promesa que resuelva al componente, para carga diferida implícita",
    ],
    answerIndex: 2,
  },
  {
    id: "c45",
    topic: "Componentes",
    question:
      "Al alternar entre pestañas con <component :is=\"currentTab\"> sin envoltorio adicional, ¿qué pasa con el estado interno del componente que deja de mostrarse?",
    options: [
      "Se pierde: el componente se desmonta al cambiar; para conservarlo hay que envolver en <KeepAlive>",
      "Se conserva automáticamente porque Vue cachea los componentes dinámicos",
      "Se conserva solo si el componente define la opción name",
      "Se serializa en memoria y se restaura si se vuelve en menos de 5 segundos",
    ],
    answerIndex: 0,
  },
  {
    id: "c46",
    topic: "Componentes",
    question:
      "Una directiva personalizada definida como función (no objeto):\napp.directive('color', (el, binding) => { el.style.color = binding.value })\n¿En qué hooks se ejecuta esa función?",
    options: [
      "Solo en mounted",
      "Solo en updated",
      "En created y mounted",
      "En mounted y updated (es el atajo para el caso común de comportamiento idéntico en ambos)",
    ],
    answerIndex: 3,
  },
  {
    id: "c47",
    topic: "Componentes",
    question:
      "Dentro de <script setup>, ¿cómo se hace disponible una directiva personalizada local para usarla como v-focus en el template?",
    options: [
      "Registrándola con defineDirective('focus', {...})",
      "Declarando cualquier variable en camelCase con prefijo v minúscula, p. ej. const vFocus = { mounted(el) { el.focus() } }",
      "Exportándola con defineExpose({ focus: directiva })",
      "Solo puede registrarse globalmente con app.directive; no hay registro local en script setup",
    ],
    answerIndex: 1,
  },
  {
    id: "c48",
    topic: "Componentes",
    question:
      "¿Qué ocurre al aplicar una directiva personalizada a un componente cuyo template tiene múltiples nodos raíz?",
    options: [
      "La directiva se aplica a cada nodo raíz por separado",
      "La directiva se aplica al fragment contenedor",
      "La directiva se ignora y Vue lanza una advertencia (con un solo nodo raíz se aplicaría a ese nodo)",
      "La directiva se pasa al hijo como entrada de $attrs para que la reubique",
    ],
    answerIndex: 2,
  },
  {
    id: "c49",
    topic: "Componentes",
    question:
      "Al crear el vnode de un componente con h(MyComponent, ...), ¿cómo deben pasarse los children?",
    options: [
      "Como funciones de slot, p. ej. h(MyComponent, null, { default: () => 'texto' }), para que el hijo controle cuándo renderizarlos",
      "Siempre como array plano de vnodes, igual que con elementos nativos, sin diferencia alguna",
      "Como string u objeto indistintamente; Vue normaliza todo a array",
      "Mediante la prop reservada children en el objeto de props",
    ],
    answerIndex: 0,
  },
  {
    id: "c50",
    topic: "Componentes",
    question:
      "Sobre useTemplateRef('input') (Vue 3.5) con <input ref=\"input\"> en el template, ¿qué es cierto?",
    options: [
      "Devuelve directamente el elemento DOM, sin necesidad de .value",
      "Requiere que la ref del template use la sintaxis :ref con función",
      "Solo funciona con componentes, no con elementos nativos",
      "Devuelve un ref cuyo valor coincide con el elemento o componente que tenga ref=\"input\"; su valor es null hasta que el elemento se monta",
    ],
    answerIndex: 3,
  },
];
