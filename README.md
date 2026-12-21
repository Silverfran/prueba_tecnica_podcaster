# prueba_tecnica_podcaster

**Definicion**

Aplicacion web single-page, para listar y reproducir la lista top 100 de podcast en Apple music podcasts.

**Stack**
ReactJs 19 - Requerido en el enunciado
TS 6.0 - Una version menor que soporta ts-eslint
Vite 8 - Como bundler similar a webpack en mi consideracion menos configuraciones
React Router - Para el manejo de las subrutas dentro de la arquitectura single-page app
React Context API - Requerido en el enunciado - no tengo experiencia previa me apoyare en documentacion y asistencia por IA.
CSS Modular - Estilos definidos a partir del enunciado, sin uso de librerias externas.
DOMPurify - Para sanear el codigo html que retorna la API de apple como lo expecifica en enunciado
ESLint Husky Prettier - Para formato de codigo y minimizar warnings y errores
Test relegados al asistente IA por optimizacion de tiempo y eficiencia.

**Arquitectura**
Single-page vertical divida en capas: ui(componentes) -> infraestructura(api + cache) -> dominio <- applicacion (hooks context)

**Estructura carpetas**

```text
src/
├── domain/
│ ├── models/
│ └── repositories/
├── application/
├── infrastructure/
│ ├── api/
│ ├── mappers/
│ └── cache/
├── ui/
│ ├── components/
│ ├── layouts/
│ └── pages/
├── app/
├── styles/
└── test/
```

**Puesta en marcha**

Requisito: Node 22.12 o superior (la version de referencia esta en `.nvmrc`).

```bash
npm install
npm run start:dev
npm run start:prod
```

- `start:dev` genera el build de desarrollo (sin minimizar, con sourcemaps) y lo sirve en http://localhost:4173
- `start:prod` genera el build de produccion (minimizado) y lo sirve en la misma URL
- `npm run dev` levanta el servidor de desarrollo con recarga en caliente en http://localhost:5173

**Scripts**

| Script                  | Que hace                                                                |
| ----------------------- | ----------------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo de Vite con recarga en caliente                  |
| `npm run build:dev`     | Build de desarrollo en `dist-dev/`, sin minimizar y con sourcemaps      |
| `npm run build`         | Build de produccion en `dist/`, minimizado                              |
| `npm run start:dev`     | `build:dev` y lo sirve                                                  |
| `npm run start:prod`    | `build` y lo sirve                                                      |
| `npm run typecheck`     | Validacion de tipos con TypeScript en modo estricto                     |
| `npm run lint`          | ESLint con reglas de tipos; falla ante cualquier warning                |
| `npm run format`        | Formatea el codigo con Prettier                                         |
| `npm test`              | Ejecuta los tests una vez                                               |
| `npm run test:coverage` | Tests con reporte de cobertura                                          |
| `npm run validate`      | Tipos, lint, formato y tests: lo mismo que revisa la CI antes del build |

**Calidad y flujo de trabajo**

- Commits con el formato de Conventional Commits, validados por commitlint en el hook `commit-msg`.
- En cada commit, lint-staged ejecuta ESLint (sin warnings permitidos) y Prettier sobre los archivos modificados.
- GitHub Actions ejecuta tipos, lint, formato, tests con cobertura y ambos builds en cada PR y en cada push a `master`.
- Tests con Vitest, Testing Library y MSW: cualquier request sin mock hace fallar el test, asi ningun test depende de la red real.
- ESLint fijado en la version 9: `eslint-plugin-jsx-a11y` todavia no declara soporte para ESLint 10.
- La API de iTunes se consume por la ruta propia `/itunes`, que el servidor de Vite y Vercel reenvian a Apple, para evitar los errores de CORS.

**Componentes**

| Componente      | Responsabilidad                                                           |
| --------------- | ------------------------------------------------------------------------- |
| `MainLayout`    | Marco comun de todas las rutas: cabecera y contenido                      |
| `Header`        | Titulo con enlace a la vista principal                                    |
| `HomePage`      | Carga el top 100, guarda el texto de busqueda y compone la vista          |
| `PodcastFilter` | Contador de resultados y campo de busqueda; controlado, sin estado propio |
| `PodcastGrid`   | Rejilla responsive de tarjetas, o un mensaje cuando no hay coincidencias  |
| `PodcastCard`   | Imagen, titulo y autor de un podcast; enlaza a su detalle                 |

**Indicador de navegacion**

- Las vistas cargan sus datos con hooks propios, no con loaders del router, asi que el router por si solo no sabe cuando la vista nueva esta lista.
- Cada carga que pasa por `useAsyncData` se registra en un `LoadingProvider` que cuenta las cargas en curso; la cabecera muestra el indicador mientras el contador es mayor que cero.
- El provider expone dos contextos: una funcion estable para iniciar cargas, que usan los hooks de datos, y el estado, que solo usa el indicador. Asi los hooks no se vuelven a renderizar cuando cambia el estado de carga.
- Si los datos de la vista siguiente ya estan en cache, la transicion es inmediata y el indicador apenas se ve: es el efecto esperado de la cache.

**Cache**

- El listado se guarda en `localStorage` con la fecha en que se obtuvo; pasado un dia se descarta y se vuelve a pedir.
- Las claves llevan el prefijo `podcaster:v1:`, asi un cambio de version invalida todo lo guardado por versiones anteriores.
- La cache es un decorador del repositorio (`CachedPodcastRepository`): ni el cliente de la API ni los hooks saben que existe.
- Las peticiones simultaneas al mismo recurso comparten una sola llamada (React StrictMode monta los efectos dos veces en desarrollo).
- Los errores no se guardan, y un fallo del almacenamiento (cuota llena, modo privado) se trata como si no hubiera cache.
- Cada podcast se guarda con su propia clave (`podcast-detail:<id>`) y la misma caducidad de un dia.
- El lookup de iTunes no trae la descripcion del podcast; se toma del top 100, que ya esta en cache, asi que abrir un podcast desde la vista principal cuesta una sola peticion.
- Resultado: despues de la primera visita, la vista principal se pinta sin esperar a la red y la API recibe una peticion por usuario al dia.

**Decisiones respecto al enunciado**

| El enunciado dice                                    | Decision                                                                                               | Motivo                                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Usar allorigins.win para acceder a la API            | Ruta propia `/itunes` como opcion principal y allorigins como respaldo, con timeout de 8 s por intento | allorigins dejaba las peticiones colgadas mas de 20 s mientras Apple respondia al instante                   |
| Errores solo en consola                              | Se registran en consola con su traza y la vista muestra ademas un mensaje breve                        | Una pagina en blanco no indica que algo fallo                                                                |
| Filtrar por titulo y autor                           | El filtro ignora mayusculas y acentos                                                                  | Artistas como Tiësto son dificiles de buscar con un teclado sin acentos                                      |
| Mostrar el numero de episodios que tiene el podcast  | Se usa `trackCount` del lookup (el total), no la cantidad de los 20 episodios obtenidos                | Coincide con el enunciado y con el diseno ("Episodes: 66" con menos filas listadas)                          |
| (sin especificar)                                    | Un id de podcast inexistente muestra "This podcast does not exist" con enlace al inicio                | iTunes responde un resultado vacio y una pagina en blanco pareceria un fallo                                 |
| (sin especificar)                                    | En pantallas de menos de 480 px la tabla oculta la columna de fecha                                    | Los titulos se siguen leyendo bien en el movil; en escritorio la tabla es igual al diseno                    |
| La vista de episodio muestra "el titulo del podcast" | Se muestra el titulo del episodio                                                                      | El diseno muestra el titulo del episodio ("Wilco - Magnetized") y el del podcast ya esta en la barra lateral |
| Mostrar la descripcion HTML interpretada             | Se interpreta despues de sanearla con DOMPurify; los enlaces abren en otra pestana                     | El HTML llega de feeds de terceros: mostrarlo sin sanear permitiria inyectar scripts (XSS)                   |

**Uso de LLM's Claude VScode Extension, como acelerador de desarrollo.**
Orquestacion de configuracion para eslint prettier husky para alinear el codigo con convenciones actuales para chequeos de pre-commits, PR, github actions.
Generacion asistida de TEST y revision de codigo, en particular el asistente detecto que allorigins dejaba las peticiones colgadas; a partir de ahi decidi usar una ruta propia `/itunes` con allorigins como respaldo y timeout. Tambien detecto que un `npm install` con el Node del sistema (22.8) resolvia versiones incompatibles de las dependencias de test.

**Lo que decidi y controle yo**
El alcance, el stack y la estructura de carpetas, definidos antes de escribir codigo.
El push, los PRs, los merges y los tags, revisando el CI antes de cada merge.
Deployment en vercel
