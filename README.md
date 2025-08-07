<div style="display: flex; justify-content: space-between; align-items:center;">
  <p align="center">
    <a href="https://www.angular.io/" target="blank">
      <img src="https://angular.io/assets/images/logos/angular/angular.svg" width="200" alt="Angular Logo"/>
    </a>
  </p>

  <p align="center">
    <a href="https://www.typescriptlang.org/" target="blank">
      <img src="public/typescript.svg" width="200" alt="TypeScript Logo"/>
    </a>
  </p>
</div>

# CountrySPA App

Aplicación que te permite buscar Países por Capital, por País o por Región mediante peticiones HTTP a la API [REST Countries](https://restcountries.com/).

La App inicia con una pantalla de presentación con un botón al centro que te lleva a la sección de búsquedas, y footer meramente decirativo.

La página de búsquedas está dividida en dos secciones, la sección de la superior te permite seleccionar el tipo de búsqueda, ya sea por **Capital**, **País** o **Región**.

En la sección inferior se presentan los resultados en una tabla que despliega información sobre los países que resultan de laconsulta a la API.

Cada una de las coincidencias tiene un enlace, el cual te permitirá abrir información extra sobre el país que estás seleccionando.

La información de las búsquedas y los resultados de las mismas, son persistentes, ya que se guardan en el Caché (usando Maps), por lo que si cambias de pagina o reinicias el navegador, la información de tus últimas búsquedas estarán disponibles.

Algunos conceptos utilizados para la generación de ésta App, son:

| Conscepto  | Concepto |
| ------------- | ------------- |
| 1. Rutas hijas.  | 11. Servicios.  |
| 2. Rutas Anidadas.  | 12. Reutilización de componentes.  |
| 3. Creación y comunicación entre componentes.  | 13. Peticiones HTTP.  |
| 4. [TailwindCSS](https://tailwindcss.com/).  | 14. Operadores de RXJS.  |
| 5. [DaisyUI](https://daisyui.com/).  | 15. Caché.  |
| 6. Archivo de rutas por feature / module.  | 16. Router.  |
| 7. Carga perezosa de módulos de rutas.  | 17. QueryParameters.  |
| 8. Resources.  | 18. Configuraciones.  |
| 9. rxResources.  | 19. Debounce.  |
| 10. Señales.  | 20. Y más.  |

Este proyecto fue generado con [Angular CLI](https://github.com/angular/angular-cli) versión 20.1.1.

## Servidor de Desarrollo

Ejecuta `ng serve` para generar un servidor de desarrollo. Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambia alguno de los archivos de origen.
