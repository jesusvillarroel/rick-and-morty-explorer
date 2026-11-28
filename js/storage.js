const FAV_KEY = 'rick_morty_favoritos_v1'; 

export function obtenerFavoritos(){
   const datos =localStorage.getItem(FAV_KEY);
    try{
       return datos !== null ? JSON.parse(datos) : [];
        
    }catch{
        return [];
    }

}
export function alternarFavorito(id) {
  const favoritos = obtenerFavoritos();
  let nuevosFavoritos;
  if(favoritos.includes(id)){
     nuevosFavoritos = favoritos.filter(favId => favId !== id);
  }
  else{
    nuevosFavoritos =[...favoritos,id];
  }
  localStorage.setItem(FAV_KEY, JSON.stringify(nuevosFavoritos));
  return nuevosFavoritos;
}