const BASE_URL = 'https://rickandmortyapi.com/api';
export  async function obtenerPersonajes({page =1,name ='',status =''}){
    const params = new URLSearchParams();
    params.append('page',page);
    if(name.trim() !==''){
        params.append('name',name.trim());
    }
    if(status !== ''){
        params.append('status',status);
    }
   const response = await fetch(`${BASE_URL}/character?${params.toString()}`);
     if (response.status === 404) {
    return { info: { pages: 0, prev: null, next: null }, results: [] };
    }
    if (!response.ok){
        throw new Error('Error al obtener los personajes de la API');
    }
    const data = await response.json();
    return data;
}
export async function obtenerPersonajesPorIds(ids) {
  if (ids.length === 0) {
    return [];
  }

  const response = await fetch(`${BASE_URL}/character/${ids.join(',')}`);

  if (!response.ok) {
    throw new Error('Error al cargar tus personajes favoritos');
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [data];
}
