import type { Question } from "../types";

export const reactivityQuestions: Question[] = [
  {
    id: "r1",
    topic: "Reactividad",
    question:
      "¿Cuál es la principal limitación de reactive() frente a ref() en Vue 3?",
    options: [
      "reactive() no soporta objetos anidados, solo propiedades de primer nivel",
      "reactive() solo acepta tipos objeto y reasignar la variable que lo contiene rompe la conexión reactiva",
      "reactive() es siempre más lento que ref() porque usa Proxy y ref() no",
      "reactive() no puede usarse fuera de la función setup()",
    ],
    answerIndex: 1,
  },
  {
    id: "r2",
    topic: "Reactividad",
    question:
      "Dado: const state = shallowRef({ count: 0 }); state.value.count++ — ¿qué ocurre?",
    options: [
      "Dispara la actualización porque count es una propiedad reactiva del ref",
      "Lanza un error porque el contenido de un shallowRef es de solo lectura",
      "Dispara la actualización solo si existe un watcher con deep: true sobre el ref",
      "No dispara ninguna actualización; con shallowRef solo la reasignación de .value es reactiva",
    ],
    answerIndex: 3,
  },
  {
    id: "r3",
    topic: "Reactividad",
    question: "¿Para qué sirve triggerRef() en Vue 3?",
    options: [
      "Fuerza la ejecución de los efectos que dependen de un shallowRef después de una mutación profunda que Vue no rastreó",
      "Convierte un ref normal en shallowRef para mejorar el rendimiento",
      "Reinicia el valor de un ref a su valor inicial y notifica a los watchers",
      "Suscribe manualmente un componente a los cambios de un ref externo",
    ],
    answerIndex: 0,
  },
  {
    id: "r4",
    topic: "Reactividad",
    question:
      "Dado: const state = reactive({ count: 0 }); const { count } = state; — ¿por qué count deja de ser reactivo?",
    options: [
      "Porque reactive() no permite acceder a propiedades fuera de una plantilla",
      "Porque el destructuring solo funciona con toRefs aplicado dentro de computed",
      "Porque count se copia por valor en la desestructuración y queda desconectado del proxy reactivo",
      "Porque las propiedades numéricas de un objeto reactive nunca son reactivas",
    ],
    answerIndex: 2,
  },
  {
    id: "r5",
    topic: "Reactividad",
    question:
      "¿Qué hace exactamente toRefs(state) sobre un objeto reactive?",
    options: [
      "Crea una copia profunda inmutable de cada propiedad del objeto",
      "Crea un ref por cada propiedad existente, sincronizado en ambas direcciones con el objeto original",
      "Convierte el objeto en shallowReactive para reducir el costo de proxies anidados",
      "Devuelve solo las propiedades que ya eran refs dentro del objeto",
    ],
    answerIndex: 1,
  },
  {
    id: "r6",
    topic: "Reactividad",
    question:
      "Desde Vue 3.3, ¿qué produce toRef(() => props.foo)?",
    options: [
      "Un ref de solo lectura cuyo .value evalúa el getter, ideal para mantener reactividad de una prop",
      "Un ref escribible que actualiza props.foo al asignarle un valor",
      "Un computed con setter implícito generado por el compilador",
      "Un error en tiempo de ejecución porque toRef solo acepta un objeto y una clave",
    ],
    answerIndex: 0,
  },
  {
    id: "r7",
    topic: "Reactividad",
    question: "¿Cuál es la diferencia clave entre toValue() y unref()?",
    options: [
      "toValue() solo funciona con shallowRef y unref() con cualquier ref",
      "unref() también ejecuta funciones getter mientras toValue() no",
      "Son alias exactos; toValue() existe solo por compatibilidad con Vue 2",
      "toValue() además de desenvolver refs ejecuta getters (funciones), mientras unref() solo desenvuelve refs",
    ],
    answerIndex: 3,
  },
  {
    id: "r8",
    topic: "Reactividad",
    question:
      "¿Por qué un computed es preferible a un método llamado en la plantilla para derivar datos?",
    options: [
      "Porque los métodos no pueden acceder a refs dentro de la plantilla",
      "Porque computed se evalúa de forma asíncrona y no bloquea el render",
      "Porque computed cachea su resultado y solo se recalcula cuando cambian sus dependencias reactivas; el método se ejecuta en cada render",
      "Porque los métodos pierden el contexto this en Composition API",
    ],
    answerIndex: 2,
  },
  {
    id: "r9",
    topic: "Reactividad",
    question:
      "Dado:\nconst fullName = computed({\n  get: () => first.value + ' ' + last.value,\n  set: (v) => { [first.value, last.value] = v.split(' '); }\n});\nfullName.value = 'Ada Lovelace';\n¿Qué ocurre?",
    options: [
      "Lanza un error porque los computed son siempre de solo lectura",
      "Asigna la cadena directamente al cache interno del computed sin tocar first ni last",
      "Se invoca el setter, actualizando first.value a 'Ada' y last.value a 'Lovelace'",
      "El setter se ejecuta pero los cambios a first y last no disparan reactividad",
    ],
    answerIndex: 2,
  },
  {
    id: "r10",
    topic: "Reactividad",
    question:
      "¿Qué mejora introdujo Vue 3.4 en el comportamiento de computed?",
    options: [
      "Si el nuevo valor calculado es idéntico al anterior (Object.is), ya no dispara los efectos que dependen de él",
      "Los computed ahora pueden ser asíncronos y devolver promesas desenvueltas",
      "Los computed se recalculan en cada tick para garantizar consistencia",
      "Los computed pasaron a usar dirty checking en lugar de tracking de dependencias",
    ],
    answerIndex: 0,
  },
  {
    id: "r11",
    topic: "Reactividad",
    question:
      "¿Cuál es la diferencia fundamental entre watch y watchEffect?",
    options: [
      "watch rastrea dependencias automáticamente y watchEffect requiere fuentes explícitas",
      "watch es perezoso, requiere fuentes explícitas y da acceso a valor anterior y nuevo; watchEffect se ejecuta de inmediato y rastrea automáticamente lo que lee",
      "watchEffect solo puede usarse fuera de componentes, watch solo dentro",
      "watch se ejecuta tras actualizar el DOM y watchEffect antes, sin forma de cambiarlo",
    ],
    answerIndex: 1,
  },
  {
    id: "r12",
    topic: "Reactividad",
    question:
      "En un watchEffect con callback async, ¿qué dependencias se rastrean?",
    options: [
      "Todas las leídas en cualquier punto del callback, incluso tras los await",
      "Ninguna; watchEffect no admite callbacks async y lanza un error",
      "Solo las leídas dentro de bloques try/catch",
      "Solo las dependencias accedidas síncronamente antes del primer await",
    ],
    answerIndex: 3,
  },
  {
    id: "r13",
    topic: "Reactividad",
    question: "¿A qué equivale watchPostEffect(cb)?",
    options: [
      "A watchEffect(cb, { flush: 'post' }): el efecto corre después de que Vue actualiza el DOM",
      "A watchEffect(cb, { immediate: false }): el efecto espera al primer cambio",
      "A watch(cb, cb, { deep: true }): observación profunda del callback",
      "A un watchEffect que solo corre una vez tras el montaje, como onMounted",
    ],
    answerIndex: 0,
  },
  {
    id: "r14",
    topic: "Reactividad",
    question:
      "¿Cuál es el principal riesgo de rendimiento al usar watchSyncEffect?",
    options: [
      "Bloquea el event loop hasta que el DOM termina de pintarse",
      "Crea un proxy profundo adicional por cada dependencia rastreada",
      "Se ejecuta síncronamente ante cada mutación individual, sin el batching que sí aplican los flush 'pre' y 'post'",
      "Impide que Vue libere memoria de los efectos al desmontar el componente",
    ],
    answerIndex: 2,
  },
  {
    id: "r15",
    topic: "Reactividad",
    question:
      "Al hacer watch(stateReactive, cb) pasando directamente un objeto reactive, ¿qué comportamiento sutil hay que conocer?",
    options: [
      "Solo se observan las propiedades de primer nivel del objeto",
      "El callback recibe copias clonadas del estado anterior y el nuevo",
      "Hay que añadir deep: true o el callback nunca se ejecuta",
      "El modo deep se activa implícitamente y newValue y oldValue apuntan al mismo objeto, por lo que comparar ambos es inútil",
    ],
    answerIndex: 3,
  },
  {
    id: "r16",
    topic: "Reactividad",
    question: "¿Qué hace la opción once: true en watch (Vue 3.4+)?",
    options: [
      "Ejecuta el callback inmediatamente una vez y lo mantiene escuchando cambios",
      "El callback se ejecuta solo ante el primer cambio de la fuente y luego el watcher se detiene automáticamente",
      "Limita el watcher a un ciclo de render por tick para evitar bucles",
      "Garantiza que el callback corra una sola vez por componente aunque se registre varias veces",
    ],
    answerIndex: 1,
  },
  {
    id: "r17",
    topic: "Reactividad",
    question:
      "Con watch(fuente, cb, { immediate: true }), ¿qué valor recibe oldValue en la primera ejecución?",
    options: [
      "El valor actual de la fuente, igual que newValue",
      "null, porque Vue inicializa los watchers con null",
      "undefined, porque no existe un valor anterior en la ejecución inicial",
      "El valor por defecto declarado en la prop o ref observado",
    ],
    answerIndex: 2,
  },
  {
    id: "r18",
    topic: "Reactividad",
    question: "¿Cuál es el propósito principal de effectScope()?",
    options: [
      "Agrupar efectos (computed, watchers) para poder detenerlos todos juntos con scope.stop(), útil en composables usados fuera de componentes",
      "Aislar el estado reactivo entre componentes hermanos para evitar fugas",
      "Limitar la profundidad de tracking de los watchers que contiene",
      "Programar efectos para que corran solo durante el SSR",
    ],
    answerIndex: 0,
  },
  {
    id: "r19",
    topic: "Reactividad",
    question: "¿Qué permite customRef() que no permite ref()?",
    options: [
      "Crear refs que solo existen en el servidor durante SSR",
      "Controlar manualmente cuándo se rastrea (track) y cuándo se notifica (trigger) la dependencia, por ejemplo para un ref con debounce",
      "Crear refs tipados con genéricos, algo imposible con ref()",
      "Compartir un mismo ref entre múltiples aplicaciones Vue",
    ],
    answerIndex: 1,
  },
  {
    id: "r20",
    topic: "Reactividad",
    question:
      "Si se hace state.config = markRaw(objetoGrande) dentro de un objeto reactive, ¿qué garantiza markRaw?",
    options: [
      "Que el objeto se congela con Object.freeze y no puede mutarse",
      "Que el objeto se observa con shallowReactive en lugar de reactive",
      "Que el objeto se serializa una sola vez para mejorar la hidratación",
      "Que ese objeto nunca será convertido en proxy reactivo, aunque se anide dentro de estructuras reactivas",
    ],
    answerIndex: 3,
  },
  {
    id: "r21",
    topic: "Reactividad",
    question: "¿Cuál es la diferencia entre readonly() y shallowReadonly()?",
    options: [
      "readonly() bloquea escrituras y lecturas; shallowReadonly() solo escrituras",
      "shallowReadonly() devuelve una copia y readonly() un proxy sobre el original",
      "readonly() aplica la restricción de forma profunda a todo lo anidado; shallowReadonly() solo protege las propiedades de primer nivel",
      "No hay diferencia funcional, solo de rendimiento en SSR",
    ],
    answerIndex: 2,
  },
  {
    id: "r22",
    topic: "Reactividad",
    question:
      "¿Por qué es necesario nextTick() para leer el DOM tras mutar estado reactivo?",
    options: [
      "Porque Vue agrupa las actualizaciones del DOM y las aplica asíncronamente en el siguiente tick; nextTick resuelve después de ese flush",
      "Porque el navegador retrasa los cambios de estado hasta el siguiente requestAnimationFrame",
      "Porque los refs solo propagan su valor al DOM cuando se llama a nextTick explícitamente",
      "Porque sin nextTick los watchers bloquean la actualización del DOM",
    ],
    answerIndex: 0,
  },
  {
    id: "r23",
    topic: "Reactividad",
    question:
      "Dado:\nwatch(count, cb);\ncount.value++;\ncount.value++;\ncount.value++;\nen el mismo tick síncrono, ¿cuántas veces se ejecuta cb con el flush por defecto?",
    options: [
      "Tres veces, una por cada incremento",
      "Dos veces: la primera mutación y la última",
      "Ninguna, porque los incrementos se cancelan entre sí",
      "Una sola vez, con el valor final, porque los callbacks se agrupan (batching) por defecto",
    ],
    answerIndex: 3,
  },
  {
    id: "r24",
    topic: "Reactividad",
    question:
      "¿Qué ocurre si se llama onMounted() dentro de un setTimeout o después de un await en setup?",
    options: [
      "El hook se registra igual pero se ejecuta con un tick de retraso",
      "Vue emite una advertencia y el hook no se asocia a la instancia: los hooks deben registrarse síncronamente durante setup",
      "El hook se asocia al componente padre en lugar del actual",
      "Funciona correctamente siempre que el componente use <Suspense>",
    ],
    answerIndex: 1,
  },
  {
    id: "r25",
    topic: "Reactividad",
    question:
      "¿Cuál de estas limpiezas es INNECESARIA hacer manualmente en onUnmounted?",
    options: [
      "Detener los watchers y computed creados síncronamente dentro de setup, porque se detienen solos al desmontar",
      "Cancelar un setInterval iniciado en onMounted",
      "Remover un event listener añadido a window",
      "Cerrar una conexión WebSocket abierta por el componente",
    ],
    answerIndex: 0,
  },
  {
    id: "r26",
    topic: "Reactividad",
    question: "¿Qué garantiza onUpdated() y qué precaución exige?",
    options: [
      "Garantiza que todos los descendientes terminaron de pintarse en pantalla; no exige precauciones",
      "Solo se dispara ante cambios de props, nunca de estado interno",
      "Garantiza que el DOM del propio componente ya refleja el nuevo estado; mutar estado reactivo dentro puede provocar un bucle infinito de actualizaciones",
      "Se ejecuta antes del parche del DOM, por lo que el DOM aún muestra el estado anterior",
    ],
    answerIndex: 2,
  },
  {
    id: "r27",
    topic: "Reactividad",
    question:
      "En Vue 3.5, ¿qué permite hacer: const { msg = 'hola' } = defineProps<{ msg?: string }>()?",
    options: [
      "Nada nuevo; sigue perdiendo reactividad como cualquier destructuring",
      "Desestructurar props manteniendo la reactividad (transformación en compilación) y declarar valores por defecto sin withDefaults",
      "Crear props bidireccionales equivalentes a defineModel",
      "Convertir las props en refs escribibles desde el hijo",
    ],
    answerIndex: 1,
  },
  {
    id: "r28",
    topic: "Reactividad",
    question:
      "Con props desestructuradas reactivas (3.5), const { count } = defineProps(...), ¿cómo se observa correctamente count con watch?",
    options: [
      "watch(count, cb), porque el compilador convierte count en un ref",
      "watch(toRaw(count), cb) para evitar el proxy de props",
      "No se puede observar una prop desestructurada; hay que usar onUpdated",
      "watch(() => count, cb), porque count compila a props.count y pasarlo directamente entregaría solo el valor actual",
    ],
    answerIndex: 3,
  },
  {
    id: "r29",
    topic: "Reactividad",
    question:
      "Si en setup se expone const obj = { id: ref(0) } y la plantilla usa {{ obj.id + 1 }}, ¿qué pasa?",
    options: [
      "Renderiza 1, porque las plantillas desenvuelven cualquier ref anidado",
      "Lanza un error de compilación de plantilla",
      "No funciona como se espera: en expresiones solo se desenvuelven los refs de nivel superior del contexto, y obj.id sigue siendo un objeto ref",
      "Renderiza 0 porque la suma se ignora sobre refs",
    ],
    answerIndex: 2,
  },
  {
    id: "r30",
    topic: "Reactividad",
    question:
      "¿Cómo se comporta un ref asignado como propiedad de un objeto reactive profundo?",
    options: [
      "Se desenvuelve automáticamente (state.foo da el valor, no el ref), pero ese desenvolvimiento NO ocurre dentro de arrays ni colecciones como Map",
      "Se desenvuelve en todos los casos, incluidos arrays y Maps",
      "Nunca se desenvuelve; siempre hay que usar .value",
      "Se desenvuelve solo en plantillas, nunca en código JavaScript",
    ],
    answerIndex: 0,
  },
  {
    id: "r31",
    topic: "Reactividad",
    question:
      "Con const state = shallowReactive({ user: { name: 'Ana' } }), ¿cuál mutación dispara actualizaciones?",
    options: [
      "state.user.name = 'Eva', porque user se proxifica al accederlo",
      "Ambas mutaciones disparan, igual que con reactive",
      "Ninguna; shallowReactive es de solo lectura",
      "state.user = { name: 'Eva' }, porque solo las propiedades de primer nivel son reactivas y user anidado queda como objeto plano",
    ],
    answerIndex: 3,
  },
  {
    id: "r32",
    topic: "Reactividad",
    question:
      "¿Por qué watch(props.count, cb) genera una advertencia de fuente inválida?",
    options: [
      "Porque las props nunca pueden observarse, ni siquiera con getter",
      "Porque props.count se evalúa en el momento y pasa un número plano; se necesita un getter () => props.count o un ref",
      "Porque watch exige siempre un array de fuentes",
      "Porque count es una prop opcional y watch requiere props obligatorias",
    ],
    answerIndex: 1,
  },
  {
    id: "r33",
    topic: "Reactividad",
    question: "¿Por qué el getter de un computed debe ser puro?",
    options: [
      "Porque puede re-ejecutarse en cualquier momento por invalidación de cache; mutar estado o lanzar efectos dentro produce comportamientos impredecibles y posibles bucles",
      "Porque Vue congela el estado global mientras se evalúa el getter",
      "Porque los getters impuros impiden la compilación de la plantilla",
      "Porque las mutaciones dentro del getter se aplican dos veces en modo desarrollo",
    ],
    answerIndex: 0,
  },
  {
    id: "r34",
    topic: "Reactividad",
    question:
      "Un watcher creado dentro de un setTimeout en setup (de forma asíncrona), ¿qué problema presenta?",
    options: [
      "No puede acceder a refs declarados en setup por el cierre léxico",
      "Se ejecuta con flush 'sync' obligatorio",
      "No queda ligado a la instancia del componente, no se detiene al desmontar y provoca una fuga de memoria si no se llama a su función de stop manualmente",
      "Vue lo convierte automáticamente en watchPostEffect",
    ],
    answerIndex: 2,
  },
  {
    id: "r35",
    topic: "Reactividad",
    question: "¿A qué expresión equivale unref(v)?",
    options: [
      "v.value ?? v",
      "isRef(v) ? v.value : v",
      "toRaw(v).value",
      "isReactive(v) ? toRefs(v) : v",
    ],
    answerIndex: 1,
  },
  {
    id: "r36",
    topic: "Reactividad",
    question:
      "Con const list = shallowRef([1, 2, 3]), ¿cuál de estas operaciones SÍ dispara a los efectos dependientes?",
    options: [
      "list.value.push(4)",
      "list.value[0] = 99",
      "list.value.length = 0",
      "list.value = [...list.value, 4]",
    ],
    answerIndex: 3,
  },
  {
    id: "r37",
    topic: "Reactividad",
    question:
      "¿Por qué const copia = { ...state } (spread de un reactive) rompe la reactividad de las propiedades primitivas?",
    options: [
      "Porque el spread copia los valores actuales a un objeto plano nuevo que ya no está conectado al proxy; los cambios futuros del proxy no se reflejan",
      "Porque el operador spread está prohibido sobre Proxies y devuelve un objeto vacío",
      "Porque el spread elimina los getters del proxy pero conserva los setters",
      "No la rompe: el objeto resultante sigue siendo reactivo por herencia de prototipo",
    ],
    answerIndex: 0,
  },
  {
    id: "r38",
    topic: "Reactividad",
    question:
      "En Vue 3.5+, ¿qué permite pasar un número a la opción deep de watch, por ejemplo deep: 2?",
    options: [
      "Define cuántas veces puede dispararse el watcher antes de detenerse",
      "Indica el número de ticks que espera antes de ejecutar el callback",
      "Limita la profundidad máxima de recorrido al rastrear el objeto observado, evitando el costo de un recorrido profundo completo",
      "Activa el modo deep solo para los primeros 2 cambios",
    ],
    answerIndex: 2,
  },
  {
    id: "r39",
    topic: "Reactividad",
    question: "¿Qué aporta onWatcherCleanup() introducido en Vue 3.5?",
    options: [
      "Reemplaza a onUnmounted para limpiar cualquier efecto del componente",
      "Limpia automáticamente las dependencias huérfanas del grafo reactivo",
      "Cancela todos los watchers del scope actual de una sola vez",
      "Permite registrar, llamándolo síncronamente dentro del callback de un watcher, una función de limpieza que corre antes de la siguiente ejecución (p. ej. abortar un fetch obsoleto)",
    ],
    answerIndex: 3,
  },
  {
    id: "r40",
    topic: "Reactividad",
    question:
      "Con el flush por defecto ('pre'), si el callback de un watcher lee el DOM del componente, ¿qué verá?",
    options: [
      "El DOM ya actualizado, porque 'pre' significa antes del pintado pero después del parche",
      "El DOM en su estado anterior, porque el callback corre antes de que el componente re-renderice",
      "Un DOM intermedio parcialmente parcheado",
      "Nada: acceder al DOM dentro de un watcher 'pre' lanza un error",
    ],
    answerIndex: 1,
  },
  {
    id: "r41",
    topic: "Reactividad",
    question:
      "Desde Vue 3.4, ¿qué recibe el getter de un computed como primer argumento?",
    options: [
      "La instancia del componente propietario",
      "Un objeto con las dependencias rastreadas en la evaluación previa",
      "El valor anterior que devolvió el computed, útil para cálculos que comparan con el resultado previo",
      "Una función onCleanup para invalidar el cache manualmente",
    ],
    answerIndex: 2,
  },
  {
    id: "r42",
    topic: "Reactividad",
    question:
      "¿Qué diferencia a un effectScope(true) (detached) de uno anidado normal?",
    options: [
      "El scope detached no es recolectado por su scope padre, por lo que padre.stop() no detiene sus efectos; debe detenerse manualmente",
      "El scope detached corre sus efectos en un Web Worker separado",
      "El scope detached solo admite computed, no watchers",
      "No hay diferencia: el booleano solo activa logs de depuración",
    ],
    answerIndex: 0,
  },
  {
    id: "r43",
    topic: "Reactividad",
    question:
      "En un customRef con debounce:\ncustomRef((track, trigger) => ({\n  get() { track(); return value; },\n  set(v) { clearTimeout(t); t = setTimeout(() => { value = v; trigger(); }, 300); }\n}))\n¿qué papel cumplen track() y trigger()?",
    options: [
      "track() inicia el temporizador y trigger() lo cancela",
      "track() valida el tipo del valor y trigger() lo persiste",
      "Ambos notifican a los watchers; se usan dos por compatibilidad con Vue 2",
      "track() registra al efecto lector como dependencia en el get; trigger() notifica a esos efectos cuando el valor finalmente cambia",
    ],
    answerIndex: 3,
  },
  {
    id: "r44",
    topic: "Reactividad",
    question:
      "Dado: const state = reactive({ count: 0 }); const ro = readonly(state); state.count++; — ¿qué valor tiene ro.count y qué pasa si se intenta ro.count++?",
    options: [
      "ro.count sigue en 0 porque readonly hace una copia; ro.count++ lanza siempre una excepción",
      "ro.count vale 1, porque el proxy readonly refleja al original; ro.count++ falla y emite una advertencia en desarrollo",
      "ro.count vale 1 y ro.count++ también funciona porque comparten el mismo target",
      "ro.count vale 0 hasta el siguiente tick; ro.count++ se ignora silenciosamente incluso en desarrollo",
    ],
    answerIndex: 1,
  },
  {
    id: "r45",
    topic: "Reactividad",
    question: "¿Qué devuelve toRaw(proxyReactive) y cuál es su riesgo?",
    options: [
      "Devuelve el objeto original sin proxy; mutarlo directamente no será rastreado y los componentes no se actualizarán",
      "Devuelve una copia profunda congelada, sin riesgo alguno",
      "Devuelve un shallowReactive equivalente que rastrea solo el primer nivel",
      "Devuelve null si el objeto tiene refs anidados",
    ],
    answerIndex: 0,
  },
  {
    id: "r46",
    topic: "Reactividad",
    question:
      "¿Qué es el parámetro onCleanup que recibe el callback de watchEffect?",
    options: [
      "Un flag booleano que indica si el efecto fue detenido",
      "Un alias de onUnmounted limitado al efecto actual",
      "Una función para registrar una limpieza que se ejecuta antes de cada re-ejecución del efecto y cuando este se detiene",
      "Una promesa que se resuelve cuando el efecto termina su primera ejecución",
    ],
    answerIndex: 2,
  },
  {
    id: "r47",
    topic: "Reactividad",
    question:
      "Dado:\ncount.value++;\nconsole.log(el.value.textContent);\nsi la plantilla muestra {{ count }}, ¿qué imprime el log?",
    options: [
      "El valor nuevo, porque las mutaciones de refs actualizan el DOM síncronamente",
      "Lanza un error porque el ref de plantilla queda invalidado durante el parche",
      "Un valor indeterminado que depende del navegador",
      "El valor anterior: el DOM aún no se actualizó; haría falta await nextTick() antes de leerlo",
    ],
    answerIndex: 3,
  },
  {
    id: "r48",
    topic: "Reactividad",
    question:
      "Entre un componente padre y su hijo, ¿en qué orden se ejecutan los hooks onMounted?",
    options: [
      "Primero el del padre, luego el del hijo, siguiendo el orden del árbol",
      "Primero el del hijo y después el del padre, porque el padre solo está montado cuando todo su subárbol lo está",
      "Ambos se ejecutan en paralelo en el mismo tick sin orden garantizado",
      "Depende de si el hijo es asíncrono; con componentes síncronos el padre va primero",
    ],
    answerIndex: 1,
  },
  {
    id: "r49",
    topic: "Reactividad",
    question:
      "Durante el renderizado en servidor (SSR), ¿qué ocurre con onMounted y onUnmounted?",
    options: [
      "No se ejecutan en el servidor; solo corren en el cliente, por lo que el acceso al DOM debe ir ahí y no en el cuerpo de setup",
      "Se ejecutan en el servidor pero con un DOM virtual simulado",
      "onMounted corre en el servidor y onUnmounted solo en el cliente",
      "Ambos corren en servidor y cliente, duplicando los efectos",
    ],
    answerIndex: 0,
  },
  {
    id: "r50",
    topic: "Reactividad",
    question:
      "Para almacenar una lista grande e inmutable (p. ej. 10.000 filas que solo se reemplazan completas), ¿cuál es la opción más eficiente?",
    options: [
      "ref(), porque su conversión profunda es perezosa y no tiene costo",
      "reactive() con markRaw en cada fila individual",
      "shallowRef(), porque evita la conversión reactiva profunda de cada fila y solo rastrea la reasignación de .value",
      "computed() envolviendo el array para aprovechar el cache",
    ],
    answerIndex: 2,
  },
];
