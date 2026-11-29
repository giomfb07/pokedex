import PokemonImage from "./PokemonImage";
import { pokemonDoTreinador } from "../services/pokedex";

function TrainerList({ treinadores, pokemons, onSelecionar }) {
  return (
    <div className="treinadores">
      {treinadores.map((t) => (
        <section className="treinador" key={t.id}>
          <h3>{t.name}</h3>
          <p>
            🏅 {t.badges} {t.badges === 1 ? "insígnia" : "insígnias"}
          </p>

          <div className="miniaturas">
            {pokemonDoTreinador(t, pokemons).map((p, i) => (
              <button
                key={`${p.id}-${i}`}
                className="mini"
                title={p.name}
                aria-label={`Ver detalhes de ${p.name}`}
                onClick={() => onSelecionar(p)}
              >
                <PokemonImage id={p.id} nome={p.name} classe="img-mini" />
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default TrainerList;
