import { useState } from "react";
import TypeBadge from "./TypeBadge";
import PokemonImage from "./PokemonImage";
import { useModal } from "../hooks/useModal";
import { corDoTipo } from "../services/cores";
import { atributos, somaAtributos, corDoValor, tiposDoPokemon, treinadoresDoPokemon } from "../services/pokedex";

function PokemonDetails({ pokemon, favorito, treinadores, onFavoritar, onEditar, onExcluir, onFechar }) {
  useModal(onFechar); // Esc fecha o modal e a rolagem da página fica travada
  const donos = treinadoresDoPokemon(pokemon.id, treinadores);
  const cor = corDoTipo(pokemon.types[0]);

  const [confirmando, setConfirmando] = useState(false); 
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  async function excluir() {
    setExcluindo(true);
    setErro("");
    try {
      await onExcluir(pokemon);
    } catch (e) {
      setErro(e.message);
      setExcluindo(false);
    }
  }

  return (
    <div className="modal-fundo" onClick={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes de ${pokemon.name}`}
        style={{ "--cor": cor }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="fechar" onClick={onFechar} aria-label="Fechar" autoFocus>
          ✕
        </button>

        <div className="modal-topo">
          <PokemonImage id={pokemon.id} nome={pokemon.name} classe="img-modal" />
          <h2>
            <span className="modal-id">#{String(pokemon.id).padStart(3, "0")}</span> {pokemon.name}
          </h2>
          <div className="tipos">
            {tiposDoPokemon(pokemon).map((t) => (
              <TypeBadge key={t} nome={t} />
            ))}
          </div>
        </div>

        <div className="modal-corpo">
          <div className="acoes">
            <button className={favorito ? "botao ativo" : "botao"} onClick={() => onFavoritar(pokemon.id)} aria-pressed={favorito}>
              {favorito ? "♥ Favoritado" : "♡ Favoritar"}
            </button>
            <button className="botao" onClick={() => onEditar(pokemon)} disabled={excluindo}>
              ✏️ Editar
            </button>
            {!confirmando && (
              <button className="botao perigo" onClick={() => setConfirmando(true)}>
                🗑️ Excluir
              </button>
            )}
          </div>

          {confirmando && (
            <div className="confirmacao" role="alertdialog" aria-label="Confirmar exclusão">
              <p>
                Excluir <b>{pokemon.name}</b> do banco de dados? Essa ação não pode ser desfeita.
              </p>
              <div className="acoes">
                <button className="botao perigo-cheio" onClick={excluir} disabled={excluindo}>
                  {excluindo ? "Excluindo..." : "Sim, excluir"}
                </button>
                <button className="botao" onClick={() => setConfirmando(false)} disabled={excluindo}>
                  Cancelar
                </button>
              </div>
            </div>
          )}
          {erro && <p className="erro" role="alert">{erro}</p>}

          <div className="barras">
            {atributos.map(([chave, rotulo]) => {
              const valor = pokemon[chave];
              return (
                <div className="barra-linha" key={chave}>
                  <span className="barra-nome">{rotulo}</span>
                  <div className="barra-fundo">
                    <div
                      className="barra-valor"
                      style={{ width: `${(valor / 255) * 100}%`, background: corDoValor(valor) }}
                    />
                  </div>
                  <span className="barra-numero">{valor}</span>
                </div>
              );
            })}
            <div className="barra-linha total">
              <span className="barra-nome">Total</span>
              <span className="barra-numero">{somaAtributos(pokemon)}</span>
            </div>
          </div>

          {donos.length > 0 && (
            <p className="donos">Treinadores: {donos.map((t) => t.name).join(", ")}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PokemonDetails;
