# Vue Product Showcase
Este proyecto consiste en una aplicación web de catálogo de productos desarrollada con Vue.js. El objetivo de la entrega es demostrar la integración de manejo de estado global, el consumo de APIs, testing automatizado y la implementación de un diseño responsivo utilizando librerías de componentes.
## Instalación y Configuración en Consola
1. **Clonar el repositorio y entrar a la carpeta:**
   - git clone `https://github.com/cacaodev/Vue-Product-Showcase.git`
   - cd vue-product-showcase
2. **Instalar las dependencias:**
   - npm install
3. **Compilar y recargar en caliente (desarrollo):**
   - npm run serve
4. **Ejecutar Pruebas Unitarias (Jest):**
   - npm run test:unit
5. **Ejecutar Prueba E2E (Cypress):**
   - npm run test:e2e
   - *Nota: Si Windows se queda cargando o presenta timeout, usar:* npm run test:e2e -- --headless
## Justificaciones Técnicas
1. **Consumo de API - DummyJSON**
   - Inicialmente iba a utilizar Fake Store API, pero debido a caídas constantes de su servidor (*Error 523*) y problemas de CORS que bloqueaban las peticiones, el consumo se migró a DummyJSON. Esta alternativa resultó ser más estable y ofrece una buena estructura de datos para manejar las categorías de los productos.
2. **Manejo de Estado - Vuex**
   - La aplicación utiliza Vuex con un store dividido en módulos (productos, filtros, favoritos) pensando en la escalabilidad del proyecto. Toda la lógica asíncrona de Axios se centralizó en las *actions* de Vuex, logrando que los componentes visuales queden limpios y enfocados únicamente en renderizar datos o despachar eventos.
3. **Pruebas Automatizadas - Jest y Cypress**
   - **Unitarias (Jest):** Se configuraron *mocks* para simular el store de Vuex y la respuesta de la API. Con esto se valida que componentes como ProductCard y ProductList rendericen la información correctamente y muestren las alertas de error de conexión.
   - **End-to-End (Cypress):** El proyecto incluye una prueba que verifica el flujo de filtrado desde la perspectiva del usuario. Debido a que la interfaz gráfica de Cypress presentaba problemas de *timeout* al iniciar en el entorno local (Windows), la ejecución se adaptó para correr validarse directamente en consola mediante el modo --headless.
4. **Librería UI y Diseño - Element Plus**
   - Se eligió Element Plus para maquetar la interfaz. Su curva de aprendizaje rápida y su sistema de grillas (el-row, el-col) facilitaron adaptar el diseño a formato responsivo. Además, se aprovechó su soporte nativo para implementar el cambio entre tema claro y oscuro de manera sencilla.
5. **Configuración del Linter**
   - Durante la fase de desarrollo, la validación estricta del linter se desactivó temporalmente (lintOnSave: false en vue.config.js). Las reglas de Prettier y ESLint bloqueaban constantemente la compilación por diferencias en los saltos de línea de Windows, por lo que se priorizó avanzar con la funcionalidad y arquitectura de la aplicación.
