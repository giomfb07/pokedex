
export const atributos = [
  ["hp", "HP"],
  ["attack", "Attack"],
  ["defense", "Defense"],
  ["specialAttack", "Special Attack"],
  ["specialDefense", "Special Defense"],
  ["speed", "Speed"],
];

export const opcoesOrdenacao = [
  { valor: "id", rotulo: "Número (ID)" },
  { valor: "name", rotulo: "Nome (A-Z)" },
  { valor: "hp", rotulo: "HP (maior primeiro)" },
  { valor: "attack", rotulo: "Attack (maior primeiro)" },
  { valor: "defense", rotulo: "Defense (maior primeiro)" },
  { valor: "specialAttack", rotulo: "Special Attack (maior primeiro)" },
  { valor: "specialDefense", rotulo: "Special Defense (maior primeiro)" },
  { valor: "speed", rotulo: "Speed (maior primeiro)" },
];

export function urlImagem(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function tiposDoPokemon(pokemon) {
  return pokemon.types.length > 0 ? pokemon.types : ["Typeless"];
}

export function filtrarPokemon(lista, busca, tipo, favoritos = null) {
  const texto = busca.trim().toLowerCase().replace("#", "");

  return lista.filter((p) => {
    const combinaBusca =
      texto === "" ||
      p.name.toLowerCase().includes(texto) ||
      (/^\d+$/.test(texto) && Number(texto) === p.id);

    const combinaTipo = tipo === "todos" || p.types.includes(tipo);

    const combinaFavorito = favoritos === null || favoritos.includes(p.id);

    return combinaBusca && combinaTipo && combinaFavorito;
  });
}

export function ordenarPokemon(lista, criterio) {
  const copia = [...lista];
  if (criterio === "id") return copia.sort((a, b) => a.id - b.id);
  if (criterio === "name") return copia.sort((a, b) => a.name.localeCompare(b.name));
  return copia.sort((a, b) => b[criterio] - a[criterio] || a.id - b.id);
}

export function somaAtributos(pokemon) {
  return atributos.reduce((total, [chave]) => total + pokemon[chave], 0);
}

export function corDoValor(valor) {
  const matiz = (Math.min(valor, 150) / 150) * 120;
  return `hsl(${matiz}, 65%, 45%)`;
}

export function pokemonDoTreinador(treinador, lista) {
  const porId = new Map(lista.map((p) => [p.id, p]));
  return treinador.pokemonIds.map((id) => porId.get(id)).filter(Boolean); 
}

export function treinadoresDoPokemon(pokemonId, treinadores) {
  return treinadores.filter((t) => t.pokemonIds.includes(pokemonId));
}
