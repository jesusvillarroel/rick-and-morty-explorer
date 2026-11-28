# 🛸 Rick & Morty Explorer

Aplicación web interactiva para explorar personajes del universo de **Rick and Morty**, construida con **JavaScript moderno (ES6+)**, **HTML5 semántico** y **Sass (arquitectura 7-1)**, con despliegue continuo en GitHub Pages.

🌐 **[Ver Demo en Vivo (GitHub Pages)](https://jesusvillarroel.github.io/rick-and-morty-explorer/)**

---

## ✨ Funcionalidades Principales

* **Exploración Paginada:** Navegación fluida a través de los 826 personajes de la API oficial de Rick and Morty.
* **Búsqueda y Filtrado Combinado:** Buscador en tiempo real optimizado con **debounce (`350ms`)** junto con filtro por estado (*Vivo*, *Muerto*, *Desconocido*).
* **Detalle de Personaje:** Modal nativo `<dialog>` con información ampliada (origen, ubicación actual, género y total de episodios).
* **Gestión de Favoritos:** Posibilidad de guardar personajes favoritos con persistencia en **`localStorage`** y vista dedicada para filtrarlos.
* **Feedback y Manejo de Errores:** Indicadores visuales de carga, estados vacíos y captura de errores de red.
* **Diseño Responsivo:** Cuadrícula adaptativa (*CSS Grid*) para móvil, tableta y escritorio.

---

## 🏗️ Arquitectura y Tecnologías

* **Bundler:** Vite
* **Estilos:** Sass con arquitectura modular **7-1** (`abstracts/`, `base/`, `layout/`, `components/`, `pages/`) utilizando `@use`.
* **JavaScript Modular:** Separación limpia de responsabilidades:
  * `js/api.js`: Consumo de la API REST con `fetch`, `async/await` y `URLSearchParams`.
  * `js/storage.js`: Persistencia de IDs favoritos en `localStorage`.
  * `js/ui.js`: Manipulación del DOM, renderizado de tarjetas y control del modal `<dialog>`.
  * `js/main.js`: Gestión centralizada del estado, *debounce* y delegación de eventos.
* **CI/CD:** Despliegue automatizado con **GitHub Actions** hacia **GitHub Pages**.

---

## 💻 Instalación y Uso Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/jesusvillarroel/rick-and-morty-explorer.git

# 2. Entrar al directorio del proyecto
cd rick-and-morty-explorer

# 3. Instalar dependencias
npm install

# 4. Iniciar servidor de desarrollo
npm run dev
```
