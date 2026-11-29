import TypeBadge from "./TypeBadge";
import PokemonImage from "./PokemonImage";
import { corDoTipo } from "../services/cores";
import { tiposDoPokemon } from "../services/pokedex";

function PokemonCard({ pokemon, favorito, onClick, onFavoritar }) {
  const { id, name, types } = pokemon;
  const cor = corDoTipo(types[0]); 

  return (
    <article className="card" style={{ "--cor": cor }}>
      <button
        className="card-abrir"
        onClick={() => onClick(pokemon)}
        aria-label={`Ver detalhes de ${name}`}
      >
        <span className="card-id">#{String(id).padStart(3, "0")}</span>
        <PokemonImage id={id} nome={name} classe="img-card" />
        <span className="card-nome">{name}</span>

        <span className="tipos">
          {tiposDoPokemon(pokemon).map((t) => (
            <TypeBadge key={t} nome={t} />
          ))}
        </span>

        <span className="card-stats">
          <span>HP <b>{pokemon.hp}</b></span>
          <span>Atk <b>{pokemon.attack}</b></span>
          <span>Def <b>{pokemon.defense}</b></span>
          <span>Sp.Atk <b>{pokemon.specialAttack}</b></span>
          <span>Sp.Def <b>{pokemon.specialDefense}</b></span>
          <span>Vel <b>{pokemon.speed}</b></span>
        </span>
      </button>

      <div className="card-acoes">
        <button
          className={favorito ? "icone-botao ativo" : "icone-botao"}
          onClick={() => onFavoritar(id)}
          aria-pressed={favorito}
          aria-label={favorito ? `Remover ${name} dos favoritos` : `Favoritar ${name}`}
          title={favorito ? "Remover dos favoritos" : "Favoritar"}
        >
          {favorito ? "♥" : "♡"}
        </button>
      </div>
    </article>
  );
}

export default PokemonCard;
