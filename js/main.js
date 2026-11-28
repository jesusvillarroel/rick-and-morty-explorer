import '/sass/stylesheets/main.scss';
import { obtenerPersonajes,obtenerPersonajesPorIds } from './api.js';
import { obtenerFavoritos,alternarFavorito} from './storage.js';
import { mostrarEstado,actualizarContadorFavoritos,actualizarPaginacion,renderizarPersonajes,abrirModalDetalle,cerrarModalDetalle } from './ui.js';
const estado = {
  pagina: 1,
  nombre: '',
  estadoFiltro: '',
  soloFavoritos: false,
  personajesActuales: [],
};
async function cargarVista() {
     mostrarEstado('Cargando personajes...');
     try{
        if(estado.soloFavoritos){
            const favIds = obtenerFavoritos();
            if(favIds.length ===0){
                renderizarPersonajes([],favIds);
                mostrarEstado('Aún no tienes personajes favoritos guardados.');
                actualizarPaginacion({ paginaActual: 1, totalPaginas: 0, tienePrev: false, tieneNext: false });
                return;
            }
            else{
                const listaFavs = await obtenerPersonajesPorIds(favIds);
                estado.personajesActuales = listaFavs;
                mostrarEstado('');
                renderizarPersonajes(listaFavs,favIds);
                actualizarPaginacion({ paginaActual: 1, totalPaginas: 0, tienePrev: false, tieneNext: false });
                return;
            }
        }
        const data = await obtenerPersonajes({
            page: estado.pagina,
            name: estado.nombre,
            status: estado.estadoFiltro,
        }); 
        estado.personajesActuales = data.results;
        const msj = data.results.length ===0 ? 
        'No se encontraron personajes con esos filtros.'
        :'';
        mostrarEstado(msj);
        renderizarPersonajes(data.results, obtenerFavoritos());
        actualizarPaginacion({ paginaActual: estado.pagina, totalPaginas: data.info.pages, tienePrev: Boolean(data.info.prev),tieneNext: Boolean(data.info.next)});

     }
     catch(error){
        mostrarEstado('⚠️ Error al conectar con la API. Intenta de nuevo.', true);
     }
    
}
const inputPersonaje = document.querySelector('#buscador-nombre');
let temporizadorBusqueda;

inputPersonaje.addEventListener('input', (event) => {
  // 1. Cancelamos el reloj anterior si el usuario sigue tecleando
  clearTimeout(temporizadorBusqueda);

  // 2. Programamos una nueva búsqueda para dentro de 350 milisegundos
  temporizadorBusqueda = setTimeout(() => {
    estado.nombre = event.target.value;
    estado.pagina = 1;
    estado.soloFavoritos = false;
    cargarVista();
  }, 350);
});

const filtroEstado =document.querySelector('#filtro-estado');

filtroEstado.addEventListener('change',(event) =>{
    estado.estadoFiltro = event.target.value;
    estado.pagina = 1;
    estado.soloFavoritos = false;
    cargarVista();
});

const paginaPrev = document.querySelector('#btn-prev');
const paginaNext = document.querySelector('#btn-next');
 paginaPrev.addEventListener('click',() =>{
    if(estado.pagina > 1){
        estado.pagina --;
        cargarVista();
    }
 });
paginaNext.addEventListener('click',() =>{
    
        estado.pagina ++;
        cargarVista();
});

const favorito =document.querySelector('#btn-ver-favoritos');
favorito.addEventListener('click',() =>{
    estado.soloFavoritos = !estado.soloFavoritos;
    favorito.classList.toggle('activo',estado.soloFavoritos);
    cargarVista();
});


const gridPersonajes = document.querySelector('#grid-personajes');

gridPersonajes.addEventListener('click', (event) => {
  const card = event.target.closest('.card-personaje');
  if (!card) return;

  const id = Number(card.dataset.id);

  // Caso A: Clic en el botón del corazón
  if (event.target.closest('[data-accion="favorito"]')) {
    const nuevosFavs = alternarFavorito(id);
    actualizarContadorFavoritos(nuevosFavs.length);

    if (estado.soloFavoritos) {
      cargarVista();
    } else {
      renderizarPersonajes(estado.personajesActuales, nuevosFavs);
    }
    return;
  }

  // Caso B: Clic en cualquier otra parte de la tarjeta -> Abrir modal
  const personaje = estado.personajesActuales.find((p) => p.id === id);
  if (personaje) {
    abrirModalDetalle(personaje);
  }
});
 const btnCerrarModal = document.querySelector('#btn-cerrar-modal');
btnCerrarModal.addEventListener('click', cerrarModalDetalle);

// Arranque inicial de la aplicación
actualizarContadorFavoritos(obtenerFavoritos().length);
cargarVista();

