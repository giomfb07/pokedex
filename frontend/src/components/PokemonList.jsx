import PokemonCard from "./PokemonCard";

function PokemonList({ lista, favoritos, mensagemVazia, onSelecionar, onFavoritar }) {
  if (lista.length === 0) {
    return <p className="vazio">{mensagemVazia}</p>;
  }
  return (
    <div className="lista">
      {lista.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          favorito={favoritos.includes(p.id)}
          onClick={onSelecionar}
          onFavoritar={onFavoritar}
        />
      ))}
    </div>
  );
}

export default PokemonList;
