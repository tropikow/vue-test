import type { Question } from "../types";

export const ecosystemQuestions: Question[] = [
  {
    id: "e1",
    topic: "Router y Estado",
    question:
      "En Vue Router 4, al navegar de /users/1 a /users/2 con la ruta '/users/:id', ¿qué ocurre con el componente de la vista?",
    options: [
      "El componente se destruye y se vuelve a crear, ejecutando mounted de nuevo",
      "El componente se recrea solo si la ruta tiene la opción reload: true",
      "La instancia del componente se reutiliza; mounted no se vuelve a ejecutar y hay que observar route.params o usar beforeRouteUpdate para reaccionar",
      "Vue Router fuerza un re-render completo pero conserva el estado local automáticamente",
    ],
    answerIndex: 2,
  },
  {
    id: "e2",
    topic: "Router y Estado",
    question:
      "¿Cuál es el orden correcto de ejecución de los guards en Vue Router 4 durante una navegación completa entre dos rutas con componentes distintos?",
    options: [
      "beforeRouteLeave → beforeEach global → beforeRouteUpdate (componentes reutilizados) → beforeEnter de la ruta → beforeRouteEnter → beforeResolve global → afterEach global",
      "beforeEach global → beforeRouteLeave → beforeEnter de la ruta → beforeRouteEnter → afterEach global → beforeResolve global",
      "beforeEnter de la ruta → beforeEach global → beforeRouteLeave → beforeResolve global → beforeRouteEnter → afterEach global",
      "beforeRouteEnter → beforeEach global → beforeRouteLeave → beforeEnter de la ruta → beforeResolve global → afterEach global",
    ],
    answerIndex: 0,
  },
  {
    id: "e3",
    topic: "Router y Estado",
    question:
      "Una ruta '/items/:id' define un guard beforeEnter. Si el usuario navega de /items/1 a /items/2, ¿se ejecuta ese guard?",
    options: [
      "Sí, beforeEnter se ejecuta en cada navegación que coincida con la ruta",
      "No, beforeEnter solo se dispara al entrar a la ruta desde otra distinta; no se ejecuta cuando solo cambian params, query o hash",
      "Sí, pero solo si la ruta tiene la opción strict: true",
      "No, beforeEnter solo se ejecuta una vez en toda la vida de la aplicación",
    ],
    answerIndex: 1,
  },
  {
    id: "e4",
    topic: "Router y Estado",
    question:
      "¿Cuál es la forma correcta de configurar lazy loading de un componente de ruta en Vue Router 4 con Vite?",
    options: [
      "component: import('./views/About.vue')",
      "component: require('./views/About.vue')",
      "component: defineAsyncComponent(() => import('./views/About.vue')) es la forma recomendada para rutas",
      "component: () => import('./views/About.vue')",
    ],
    answerIndex: 3,
  },
  {
    id: "e5",
    topic: "Router y Estado",
    question:
      "En rutas anidadas, ¿qué ocurre si el path de una ruta hija empieza con '/' (por ejemplo, children: [{ path: '/settings' }])?",
    options: [
      "Se trata como ruta desde la raíz del sitio, pero el componente se sigue renderizando dentro del router-view del padre",
      "Vue Router lanza un error porque los hijos no pueden empezar con '/'",
      "El '/' inicial se ignora y el path se concatena al del padre de todas formas",
      "La ruta hija se promueve a ruta de primer nivel y deja de renderizarse dentro del padre",
    ],
    answerIndex: 0,
  },
  {
    id: "e6",
    topic: "Router y Estado",
    question:
      "Para renderizar varios componentes a la vez en una misma ruta usando named views, ¿qué configuración es correcta?",
    options: [
      "Definir component como un array y Vue Router los asigna por orden de aparición de los router-view",
      "Usar views: { sidebar: Sidebar, main: Main } en el registro de la ruta",
      "Usar la opción components (plural) con claves que coincidan con el atributo name de cada router-view; la clave default corresponde al router-view sin nombre",
      "Anidar varios router-view y pasar el componente mediante la prop view de cada uno",
    ],
    answerIndex: 2,
  },
  {
    id: "e7",
    topic: "Router y Estado",
    question:
      "En la función scrollBehavior(to, from, savedPosition) de Vue Router 4, ¿cuándo está disponible savedPosition?",
    options: [
      "Siempre que la ruta de destino se haya visitado antes en la sesión",
      "Solo en navegaciones tipo popstate, es decir, al usar los botones atrás/adelante del navegador",
      "Solo cuando se navega con router.push pasando la opción savePosition: true",
      "Siempre, porque Vue Router guarda la posición de scroll en sessionStorage automáticamente",
    ],
    answerIndex: 1,
  },
  {
    id: "e8",
    topic: "Router y Estado",
    question:
      "En un componente con <script setup> se escribe:\nconst { params } = useRoute();\n¿Qué problema tiene este código?",
    options: [
      "Ninguno, useRoute devuelve refs y la desestructuración los conserva",
      "useRoute no puede llamarse dentro de <script setup>, solo en setup() clásico",
      "params queda congelado porque useRoute devuelve una copia inmutable de la ruta",
      "Se pierde la reactividad: params deja de actualizarse al navegar; hay que usar computed(() => route.params) o toRefs",
    ],
    answerIndex: 3,
  },
  {
    id: "e9",
    topic: "Router y Estado",
    question:
      "Una ruta padre define meta: { requiresAuth: true } y su hija meta: { layout: 'admin' }. Al visitar la hija, ¿qué contiene route.meta?",
    options: [
      "{ requiresAuth: true, layout: 'admin' }, porque route.meta fusiona de forma superficial los meta de todos los registros coincidentes, de padre a hijo",
      "Solo { layout: 'admin' }, porque el meta de la hija reemplaza por completo al del padre",
      "Solo { requiresAuth: true }, porque el meta del padre tiene prioridad",
      "Un array con ambos objetos meta, uno por cada registro coincidente",
    ],
    answerIndex: 0,
  },
  {
    id: "e10",
    topic: "Router y Estado",
    question:
      "Una ruta '/home' tiene redirect: '/dashboard' y también define beforeEnter. ¿Qué ocurre con ese guard al visitar /home?",
    options: [
      "Se ejecuta antes de aplicar la redirección, permitiendo cancelarla",
      "Se ejecuta dos veces: una en /home y otra en /dashboard",
      "No se ejecuta: los navigation guards no se aplican sobre el registro que redirige, solo sobre la ruta destino",
      "Se ejecuta solo si la redirección se define como función",
    ],
    answerIndex: 2,
  },
  {
    id: "e11",
    topic: "Router y Estado",
    question:
      "Una SPA usa createWebHistory(). Al recargar el navegador directamente en /products/42 en producción aparece un 404. ¿Cuál es la causa más probable?",
    options: [
      "Falta registrar la ruta con la opción ssr: true para soportar acceso directo",
      "El servidor no tiene configurado el fallback que reescribe todas las rutas a index.html, requisito del modo history",
      "createWebHistory solo funciona en desarrollo; en producción hay que usar createWebHashHistory obligatoriamente",
      "Las rutas dinámicas con params no soportan recarga directa en el modo history",
    ],
    answerIndex: 1,
  },
  {
    id: "e12",
    topic: "Router y Estado",
    question:
      "¿Cómo se define una ruta catch-all (404) en Vue Router 4?",
    options: [
      "{ path: '*', component: NotFound }, igual que en Vue Router 3",
      "{ path: '/404', alias: '*', component: NotFound }",
      "{ path: '/**', component: NotFound }",
      "{ path: '/:pathMatch(.*)*', component: NotFound }, usando un param con expresión regular personalizada",
    ],
    answerIndex: 3,
  },
  {
    id: "e13",
    topic: "Router y Estado",
    question: "¿Qué devuelve router.push() en Vue Router 4?",
    options: [
      "Una Promise que se resuelve al terminar la navegación: con undefined si tuvo éxito, o con un NavigationFailure si fue abortada o duplicada",
      "undefined; para esperar la navegación hay que usar router.afterEach",
      "Un booleano síncrono que indica si la ruta existe",
      "Una Promise que se rechaza siempre que la navegación no se complete, incluyendo navegaciones duplicadas",
    ],
    answerIndex: 0,
  },
  {
    id: "e14",
    topic: "Router y Estado",
    question:
      "En un guard global:\nrouter.beforeEach((to) => {\n  if (!isAuthenticated && to.meta.requiresAuth) return false;\n});\n¿Qué ocurre al retornar false?",
    options: [
      "Se redirige automáticamente a la ruta raíz '/'",
      "Se lanza una excepción NavigationAborted que hay que capturar",
      "La navegación se cancela y la URL del navegador se restablece a la de la ruta de origen",
      "La navegación continúa porque false solo es válido como argumento de next()",
    ],
    answerIndex: 2,
  },
  {
    id: "e15",
    topic: "Router y Estado",
    question:
      "En Composition API, ¿qué guards in-component están disponibles como composables en Vue Router 4?",
    options: [
      "onBeforeRouteEnter, onBeforeRouteUpdate y onBeforeRouteLeave",
      "Solo onBeforeRouteUpdate y onBeforeRouteLeave; no existe onBeforeRouteEnter porque el componente aún no se ha creado cuando ese guard se ejecuta",
      "Solo onBeforeRouteLeave; los demás se configuran en la definición de la ruta",
      "Ninguno; los guards in-component solo existen en Options API",
    ],
    answerIndex: 1,
  },
  {
    id: "e16",
    topic: "Router y Estado",
    question:
      "¿Cuál es la particularidad del guard beforeRouteEnter respecto a los demás guards in-component?",
    options: [
      "No tiene acceso a this porque el componente aún no existe, pero es el único que acepta un callback en next(vm => ...) que recibe la instancia ya creada",
      "Tiene acceso a this pero no puede cancelar la navegación",
      "Se ejecuta después de mounted, por lo que this ya está disponible",
      "Es el único guard que se ejecuta también cuando cambian los params de la misma ruta",
    ],
    answerIndex: 0,
  },
  {
    id: "e17",
    topic: "Router y Estado",
    question:
      "¿Qué caracteriza al hook global router.afterEach en Vue Router 4?",
    options: [
      "Recibe next como tercer argumento para encadenar redirecciones",
      "Puede cancelar la navegación retornando false",
      "Solo se ejecuta cuando la navegación falla",
      "No puede afectar la navegación; recibe (to, from, failure) y es útil para analítica o cambiar el título de la página",
    ],
    answerIndex: 3,
  },
  {
    id: "e18",
    topic: "Router y Estado",
    question:
      "Con props: true en una ruta '/user/:id', ¿qué recibe el componente como props?",
    options: [
      "Los params y la query string combinados en un solo objeto",
      "El objeto route completo como prop route",
      "Solo route.params (id en este caso); para mapear la query hay que usar la forma de función: props: route => ({ ... })",
      "Nada; props: true solo habilita la inyección de useRoute en el componente",
    ],
    answerIndex: 2,
  },
  {
    id: "e19",
    topic: "Router y Estado",
    question:
      "Además del callback next(), ¿qué API alternativa ofrecen los guards de Vue Router 4 para controlar la navegación?",
    options: [
      "Llamar a router.abort() o router.continue() dentro del guard",
      "Retornar un valor: false cancela, un objeto de localización de ruta redirige, y true o undefined permiten continuar",
      "Lanzar una excepción RouterCancel para cancelar y RouterRedirect para redirigir",
      "Asignar to.cancelled = true o to.redirectTo = '/login' antes de que el guard termine",
    ],
    answerIndex: 1,
  },
  {
    id: "e20",
    topic: "Router y Estado",
    question:
      "¿En qué momento exacto se ejecuta el guard global router.beforeResolve y para qué resulta especialmente útil?",
    options: [
      "Justo antes de confirmar la navegación, después de todos los guards in-component y de resolver los componentes asíncronos; ideal para una verificación final o fetch de datos que requiere la ruta ya resuelta",
      "Antes que beforeEach, para resolver los params dinámicos de la ruta",
      "Después de confirmar la navegación, justo antes de actualizar el DOM",
      "Solo cuando la ruta tiene componentes lazy, inmediatamente después de descargarlos pero antes de beforeEach",
    ],
    answerIndex: 0,
  },
  {
    id: "e21",
    topic: "Router y Estado",
    question:
      "En un store de Pinia con sintaxis setup (defineStore('x', () => { ... })), ¿cómo se mapean los elementos retornados?",
    options: [
      "Todo lo retornado se trata como state; los getters y actions requieren la sintaxis de options",
      "ref() → getters, computed() → state, function → actions",
      "Las funciones se vuelven getters si retornan un valor y actions si no retornan nada",
      "ref() y reactive() → state, computed() → getters, function → actions",
    ],
    answerIndex: 3,
  },
  {
    id: "e22",
    topic: "Router y Estado",
    question:
      "¿Por qué este código es problemático?\nconst { count, increment } = useCounterStore();\n¿Y cuál es la solución correcta?",
    options: [
      "count e increment quedan ambos sin reactividad; hay que envolver todo el store con storeToRefs",
      "count pierde la reactividad al desestructurar; la solución es const { count } = storeToRefs(store) para state y getters, y desestructurar las actions directamente del store",
      "increment pierde su binding de this; hay que usar store.increment.bind(store)",
      "El código es correcto: Pinia usa Proxies y la desestructuración conserva la reactividad",
    ],
    answerIndex: 1,
  },
  {
    id: "e23",
    topic: "Router y Estado",
    question:
      "¿Qué ventaja tiene la forma de función de $patch?\nstore.$patch((state) => {\n  state.items.push(newItem);\n  state.hasChanged = true;\n});",
    options: [
      "Es la única forma de $patch que dispara los getters dependientes",
      "Hace el cambio inmutable: Pinia clona el state antes de pasarlo a la función",
      "Permite mutaciones complejas como push en arrays y agrupa todos los cambios en una sola entrada de devtools y una sola notificación a $subscribe",
      "Ejecuta los cambios de forma asíncrona en el siguiente tick para mejorar el rendimiento",
    ],
    answerIndex: 2,
  },
  {
    id: "e24",
    topic: "Router y Estado",
    question:
      "Un store.$subscribe() registrado dentro de un componente deja de ejecutarse tras navegar a otra página. ¿Por qué y cómo se evita?",
    options: [
      "Las suscripciones se ligan por defecto al componente donde se registran y se eliminan al desmontarse; para conservarla hay que pasar { detached: true }",
      "Pinia limita cada store a una sola suscripción activa y la nueva página la sobrescribió",
      "$subscribe solo escucha cambios hechos con $patch, y la nueva página muta el state directamente",
      "El store se destruye al desmontar el componente; hay que marcarlo como persistent: true",
    ],
    answerIndex: 0,
  },
  {
    id: "e25",
    topic: "Router y Estado",
    question:
      "En store.$onAction(({ after, onError }) => { ... }), ¿cuándo se ejecuta el callback registrado con after?",
    options: [
      "Inmediatamente antes de que la action empiece a ejecutarse",
      "Solo si la action es síncrona; para actions async hay que usar onSettled",
      "Cada vez que la action muta el state, una vez por mutación",
      "Cuando la action termina con éxito; si la action es async, espera a que la Promise se resuelva y recibe el valor retornado",
    ],
    answerIndex: 3,
  },
  {
    id: "e26",
    topic: "Router y Estado",
    question:
      "Para crear un getter de Pinia que reciba argumentos, como getUserById(id), ¿qué hay que hacer y qué consecuencia tiene?",
    options: [
      "Declararlo en actions, porque los getters nunca pueden recibir argumentos ni indirectamente",
      "Hacer que el getter retorne una función: getUserById: (state) => (id) => state.users.find(u => u.id === id); como consecuencia el getter deja de cachearse y se ejecuta en cada llamada",
      "Usar la opción args: ['id'] en la definición del getter para mantener el caché por argumento",
      "Pasar los argumentos como segundo parámetro del getter: getUserById(state, id)",
    ],
    answerIndex: 1,
  },
  {
    id: "e27",
    topic: "Router y Estado",
    question:
      "En un store de Pinia con sintaxis de options, ¿cómo accede un getter a otro getter del mismo store?",
    options: [
      "Recibiéndolo como segundo argumento: doubleCount(state, getters)",
      "Importando el getter con useGetters() dentro de la definición",
      "A través de this (this.otherGetter), usando una función normal —no arrow— y tipando el retorno explícitamente si se necesita inferencia en TypeScript",
      "No es posible: los getters de Pinia solo pueden leer el state",
    ],
    answerIndex: 2,
  },
  {
    id: "e28",
    topic: "Router y Estado",
    question:
      "¿Cómo se agrega una propiedad compartida (por ejemplo, un router o un cliente HTTP) a todos los stores mediante un plugin de Pinia?",
    options: [
      "Definir una función que recibe el contexto ({ pinia, app, store, options }) y retorna un objeto con las propiedades a añadir, y registrarla con pinia.use()",
      "Llamar a defineStore.extend({ http }) antes de crear los stores",
      "Pasar la opción globals: { http } a createPinia()",
      "Usar app.provide('http', http) y Pinia lo inyecta automáticamente en cada store",
    ],
    answerIndex: 0,
  },
  {
    id: "e29",
    topic: "Router y Estado",
    question:
      "En una app con SSR, ¿cuál es el mecanismo correcto para hidratar el estado de Pinia en el cliente?",
    options: [
      "Pinia sincroniza el estado automáticamente mediante cookies firmadas",
      "Volver a ejecutar todas las actions de inicialización en el cliente para reconstruir el estado",
      "Serializar pinia.state.value en el HTML durante el render del servidor y, en el cliente, asignarlo de vuelta a pinia.state.value antes de montar la app",
      "Llamar a store.$hydrate() en el hook onServerPrefetch de cada componente",
    ],
    answerIndex: 2,
  },
  {
    id: "e30",
    topic: "Router y Estado",
    question:
      "¿Cuál es una diferencia real de Pinia frente a Vuex 4?",
    options: [
      "Pinia exige que todo cambio de estado pase por una action registrada",
      "Pinia elimina las mutations: las actions (o cualquier código) pueden mutar el state directamente, y en lugar de módulos anidados con namespaces se definen stores planos independientes",
      "Pinia no tiene soporte de devtools, a cambio de ser más ligero",
      "Vuex tiene mejor inferencia de TypeScript porque sus tipos son más estrictos",
    ],
    answerIndex: 1,
  },
  {
    id: "e31",
    topic: "Router y Estado",
    question:
      "¿Cómo se debe usar un store de Pinia dentro de un navigation guard de Vue Router?",
    options: [
      "Crear una nueva instancia de Pinia dentro del guard para evitar conflictos",
      "Llamar a useAuthStore() en el nivel superior del módulo del router para que esté disponible en todos los guards",
      "Pasar el store como tercer argumento de beforeEach",
      "Llamar a useAuthStore() dentro del cuerpo del guard, garantizando que se ejecute después de que Pinia ya esté instalada en la app",
    ],
    answerIndex: 3,
  },
  {
    id: "e32",
    topic: "Router y Estado",
    question: "¿Qué ocurre al llamar a store.$reset() según el tipo de store?",
    options: [
      "Funciona de fábrica solo en stores de options (recrea el state desde la función state); en stores de setup lanza un error salvo que implementes tu propio $reset, por ejemplo en un plugin",
      "Funciona igual en ambos tipos de store, porque Pinia guarda una copia del estado inicial",
      "Solo funciona en stores de setup, porque options stores no conservan la función state original",
      "Está deprecado en Pinia 2; hay que usar store.$patch(initialState)",
    ],
    answerIndex: 0,
  },
  {
    id: "e33",
    topic: "Router y Estado",
    question:
      "En un store de setup de Pinia se declara un ref pero no se incluye en el objeto retornado para mantenerlo \"privado\". ¿Qué problema causa esto?",
    options: [
      "Ninguno: es el patrón recomendado para estado privado en Pinia",
      "El ref se elimina por garbage collection al no tener referencias externas",
      "Pinia no puede registrar esa parte del estado, lo que rompe SSR, devtools y plugins que dependen del state completo; hay que retornar todas las propiedades de estado",
      "Solo falla en producción, porque el tree-shaking elimina el ref no retornado",
    ],
    answerIndex: 2,
  },
  {
    id: "e34",
    topic: "Router y Estado",
    question:
      "¿Es válido en Pinia mutar el state directamente desde un componente, por ejemplo store.count++?",
    options: [
      "No, lanza un error en modo estricto igual que Vuex",
      "Sí, es válido y reactivo; a diferencia de Vuex no hay mutations obligatorias, aunque $patch permite agrupar varios cambios en una sola notificación",
      "Sí, pero el cambio no aparece en devtools ni dispara $subscribe",
      "Solo si el store se creó con la opción strict: false",
    ],
    answerIndex: 1,
  },
  {
    id: "e35",
    topic: "Router y Estado",
    question:
      "¿Cuál es la forma correcta de que un store de Pinia use otro store (por ejemplo, cartStore necesita userStore)?",
    options: [
      "Importar el state del otro store directamente desde su módulo para evitar acoplamiento",
      "Registrar la dependencia con la opción depends: ['user'] en defineStore",
      "No es posible: los stores de Pinia están aislados y deben comunicarse mediante eventos",
      "Llamar a useUserStore() dentro de la action o getter donde se necesita; incluso dos stores pueden usarse mutuamente mientras no lean el estado del otro de forma circular durante su creación",
    ],
    answerIndex: 3,
  },
  {
    id: "e36",
    topic: "Router y Estado",
    question:
      "¿En qué escenario provide/inject es una mejor elección que un store de Pinia?",
    options: [
      "Cuando el estado pertenece a un subárbol de componentes concreto (por ejemplo, cada instancia de un widget complejo con su propio contexto), de modo que cada subárbol tiene su propia copia aislada",
      "Cuando se necesita inspeccionar el estado en devtools con time travel",
      "Cuando varios árboles de componentes sin relación de ancestro necesitan compartir el mismo estado",
      "Cuando el estado debe sobrevivir a la destrucción del subárbol que lo creó",
    ],
    answerIndex: 0,
  },
  {
    id: "e37",
    topic: "Router y Estado",
    question:
      "Un composable declara const state = ref({}) fuera de la función exportada para compartir estado global. ¿Qué riesgo introduce esto en SSR?",
    options: [
      "El ref no es serializable y el render del servidor falla",
      "Ninguno: cada render de servidor reimporta los módulos desde cero",
      "Contaminación de estado entre peticiones: el módulo vive en el proceso del servidor y su estado persiste entre requests, pudiendo filtrar datos de un usuario a otro",
      "El cliente no puede hidratar refs creados fuera de setup()",
    ],
    answerIndex: 2,
  },
  {
    id: "e38",
    topic: "Router y Estado",
    question:
      "Al usar provide/inject para compartir estado, ¿cuál es el patrón recomendado para evitar que los descendientes lo muten sin control?",
    options: [
      "Proveer una copia profunda con structuredClone en cada inject",
      "Proveer el estado envuelto en readonly() junto con funciones explícitas de mutación, manteniendo los cambios localizados en el proveedor",
      "Usar inject con la opción { writable: false }",
      "Congelar el objeto con Object.freeze antes de proveerlo",
    ],
    answerIndex: 1,
  },
  {
    id: "e39",
    topic: "Router y Estado",
    question:
      "Frente a un composable con estado global (ref a nivel de módulo), ¿qué aporta Pinia que justifica usarlo en una app mediana o grande?",
    options: [
      "Mejor rendimiento, porque los stores de Pinia evitan los Proxies de Vue",
      "Es la única forma de compartir estado entre componentes hermanos",
      "Recarga de página sin perder estado, gracias a persistencia automática en localStorage",
      "Integración con devtools (inspección y timeline), manejo seguro de SSR por petición, sistema de plugins y un patrón consistente de organización por stores",
    ],
    answerIndex: 3,
  },
  {
    id: "e40",
    topic: "Router y Estado",
    question:
      "Dos componentes hermanos muy alejados en el árbol necesitan leer y mutar el mismo estado reactivo. Considerando que Vue 3 eliminó $on/$off, ¿cuál es el enfoque más adecuado?",
    options: [
      "Un store de Pinia (o estado global compartido), en lugar de prop drilling a través de muchos niveles o de reintroducir un event bus con mitt",
      "Emitir eventos personalizados con un event bus basado en una instancia de Vue",
      "Usar refs de plantilla y acceder al estado del hermano mediante $refs desde el padre",
      "Sincronizar ambos componentes mediante localStorage y el evento storage",
    ],
    answerIndex: 0,
  },
  {
    id: "e41",
    topic: "Router y Estado",
    question:
      "¿Cuál es la regla principal sobre dónde y cómo invocar un composable, y cuál es su razón de fondo?",
    options: [
      "Puede llamarse en cualquier lugar, incluso en callbacks de eventos, porque los composables son funciones puras",
      "Debe llamarse solo dentro de watchEffect para que sus refs queden registrados como dependencias",
      "Debe llamarse de forma síncrona dentro de <script setup> o setup(), para que llamadas internas como onMounted o inject puedan asociarse a la instancia de componente activa",
      "Debe llamarse una sola vez por aplicación; Vue cachea el resultado para las demás llamadas",
    ],
    answerIndex: 2,
  },
  {
    id: "e42",
    topic: "Router y Estado",
    question:
      "En un setup asíncrono:\nawait fetchConfig();\nuseAnalytics(); // composable que internamente llama onMounted\n¿Qué problema aparece?",
    options: [
      "Ninguno, porque <script setup> restaura siempre el contexto en cualquier código tras un await",
      "Tras el await puede no haber instancia de componente activa al ejecutarse código de terceros, por lo que onMounted no se registra (Vue avisa de que no hay instancia activa); el composable debe llamarse antes de cualquier await",
      "onMounted se registra dos veces, una por cada microtask del await",
      "El composable se ejecuta antes del fetch porque los composables se hoistan al inicio del setup",
    ],
    answerIndex: 1,
  },
  {
    id: "e43",
    topic: "Router y Estado",
    question:
      "¿Por qué la convención es que un composable retorne un objeto plano con refs (return { x, y }) en lugar de un objeto reactive()?",
    options: [
      "Porque reactive() no puede contener refs anidados",
      "Porque los objetos reactive no pueden retornarse desde funciones, solo desde setup()",
      "Por rendimiento: los refs ocupan menos memoria que un Proxy reactive",
      "Porque al desestructurar un objeto reactive se pierde la conexión reactiva, mientras que con refs cada propiedad conserva su reactividad tras desestructurar",
    ],
    answerIndex: 3,
  },
  {
    id: "e44",
    topic: "Router y Estado",
    question:
      "Dado este composable:\nconst count = ref(0);\nexport function useCounter() {\n  return { count, increment: () => count.value++ };\n}\n¿Qué comportamiento tendrá en los componentes que lo usen?",
    options: [
      "Todos los componentes comparten el mismo count: el ref vive a nivel de módulo y actúa como singleton; para estado independiente, el ref debe declararse dentro de la función",
      "Cada componente recibe su propia copia de count, porque cada llamada a useCounter crea un nuevo closure",
      "El primer componente obtiene el ref real y los demás reciben copias de solo lectura",
      "Vue lanza un warning por declarar un ref fuera de setup()",
    ],
    answerIndex: 0,
  },
  {
    id: "e45",
    topic: "Router y Estado",
    question:
      "Un composable quiere aceptar como argumento un valor plano, un ref o un getter (MaybeRefOrGetter). ¿Cuál es la forma idiomática de consumirlo manteniendo la reactividad?",
    options: [
      "Convertirlo siempre con unref(), que también ejecuta getters",
      "Normalizarlo con toValue() y leerlo dentro de un contexto reactivo como computed o watchEffect, para que el acceso quede registrado como dependencia",
      "Exigir refs en la firma y documentar que no se aceptan getters",
      "Usar reactive() sobre el argumento para envolver cualquier tipo de entrada",
    ],
    answerIndex: 1,
  },
  {
    id: "e46",
    topic: "Router y Estado",
    question:
      "En un proyecto Vue con Vite, defines API_SECRET=abc y VITE_API_URL=https://api.x.com en .env. ¿Qué verá el código cliente en import.meta.env?",
    options: [
      "Ambas variables, porque .env se inyecta completo en el bundle",
      "Ninguna: las variables de entorno requieren el plugin vite-plugin-env",
      "Solo VITE_API_URL; las variables sin el prefijo VITE_ no se exponen al cliente para evitar fugas accidentales (el prefijo es configurable con envPrefix)",
      "Solo API_SECRET, porque el prefijo VITE_ se reserva para uso interno de Vite",
    ],
    answerIndex: 2,
  },
  {
    id: "e47",
    topic: "Router y Estado",
    question:
      "¿Por qué este código imprime undefined en un build de Vite aunque la variable exista?\nconst key = 'VITE_API_URL';\nconsole.log(import.meta.env[key]);",
    options: [
      "Porque Vite reemplaza import.meta.env.VITE_X de forma estática en build; el acceso dinámico con corchetes no puede ser analizado ni reemplazado",
      "Porque import.meta.env solo está disponible en vite.config.ts, no en el código de la app",
      "Porque las variables VITE_ solo existen en desarrollo y se eliminan en producción",
      "Porque import.meta.env es un Map y requiere .get(key) en lugar de corchetes",
    ],
    answerIndex: 0,
  },
  {
    id: "e48",
    topic: "Router y Estado",
    question:
      "¿Qué devuelve import.meta.glob('./modules/*.ts') en Vite por defecto?",
    options: [
      "Un array con los contenidos ya importados de cada módulo",
      "Una Promise que se resuelve con todos los módulos cargados",
      "Un objeto con los módulos importados de forma estática, equivalente a eager: true",
      "Un objeto que mapea cada ruta a una función de import dinámico (lazy); para importar estáticamente hay que pasar { eager: true }",
    ],
    answerIndex: 3,
  },
  {
    id: "e49",
    topic: "Router y Estado",
    question:
      "Configuraste el alias '@' → 'src' en vite.config.ts (resolve.alias), pero el editor y tsc siguen marcando error en los imports '@/...'. ¿Qué falta?",
    options: [
      "Reiniciar Vite con la flag --force para regenerar el caché de dependencias",
      "Declarar también el alias en tsconfig (compilerOptions.paths con baseUrl), porque TypeScript no lee la configuración de Vite",
      "Instalar el paquete @types/vite-alias para que TypeScript reconozca los alias",
      "Usar el prefijo '~' en lugar de '@', que es el único que TypeScript soporta nativamente",
    ],
    answerIndex: 1,
  },
  {
    id: "e50",
    topic: "Router y Estado",
    question:
      "En Vite, con los archivos .env, .env.local, .env.production y .env.production.local presentes, ¿cuál es el orden de prioridad (de mayor a menor) al hacer un build de producción?",
    options: [
      ".env > .env.local > .env.production > .env.production.local",
      ".env.local > .env.production.local > .env.production > .env",
      ".env.production.local > .env.production > .env.local > .env, donde los específicos de modo prevalecen sobre los genéricos",
      ".env.production > .env.production.local > .env > .env.local",
    ],
    answerIndex: 2,
  },
];
