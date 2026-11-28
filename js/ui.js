export function mostrarEstado(mensaje, esError = false){
    const estadoMsj = document.querySelector('#estado-mensaje');
    estadoMsj.textContent =mensaje;
    estadoMsj.classList.toggle('error',esError);
}
export function actualizarContadorFavoritos(cantidad){
    const contador = document.querySelector('#contador-fav');
    contador.textContent =cantidad;
    
}
export function actualizarPaginacion({ paginaActual, totalPaginas, tienePrev, tieneNext }){
    const infoPagina = document.querySelector('#info-pagina');
    const btnPrev = document.querySelector('#btn-prev');
    const btnNext = document.querySelector('#btn-next');
    infoPagina.textContent = totalPaginas === 0 ? 'Sin páginas' : `Página ${paginaActual} de ${totalPaginas}`;
    btnPrev.disabled = !tienePrev;
    btnNext.disabled = !tieneNext;
}
export function renderizarPersonajes(personajes, favoritosIds){
    const grid = document.querySelector('#grid-personajes');
    grid.innerHTML ='';
    personajes.forEach((personaje) => {

        const esFav = favoritosIds.includes(personaje.id);
        const card = document.createElement('article');
        card.classList.add('card-personaje');
        card.dataset.id = personaje.id;
       card.innerHTML = `
         <img src="${personaje.image}" alt="${personaje.name}" loading="lazy" />
         <div class="card-info">
           <div class="card-header">
             <h3>${personaje.name}</h3>
             <button type="button" class="btn-fav" data-accion="favorito">${esFav ? '❤️' : '🤍'}</button>
           </div>
           <p class="estado">
             <span class="status-dot ${personaje.status.toLowerCase()}"></span>
             ${personaje.status} - ${personaje.species}
           </p>
           <p><strong>Ubicación:</strong> ${personaje.location.name}</p>
         </div>
       `;
        grid.appendChild(card);

    });

}
export function abrirModalDetalle(personaje){
    const modal = document.querySelector('#modal-detalle');
    const contenido = document.querySelector('#contenido-modal');
    contenido.innerHTML = `
    <img src="${personaje.image}" alt="${personaje.name}" />
    <div class="detalle-info">
    <h2>${personaje.name}</h2>
    <p><strong>Estado:</strong> ${personaje.status}</p>
    <p><strong>Especie:</strong> ${personaje.species}</p>
    <p><strong>Género:</strong> ${personaje.gender}</p>
    <p><strong>Origen:</strong> ${personaje.origin.name}</p>
    <p><strong>Ubicación actual:</strong> ${personaje.location.name}</p>
    <p><strong>Apariciones:</strong> ${personaje.episode.length} episodios</p>
    </div>
    `;
    modal.showModal();
 
}
export function cerrarModalDetalle(){
    const modal = document.querySelector('#modal-detalle');
    modal.close();
}