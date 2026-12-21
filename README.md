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
