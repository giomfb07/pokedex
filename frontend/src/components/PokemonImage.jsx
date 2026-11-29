import { useState } from "react";
import { urlImagem } from "../services/pokedex";

function PokemonImage({ id, nome, classe }) {
  const [idComErro, setIdComErro] = useState(null);

  if (idComErro === id) {
    return (
      <span className={`${classe} imagem-falha`} role="img" aria-label={nome}>
        ?
      </span>
    );
  }

  return (
    <img
      className={classe}
      src={urlImagem(id)}
      alt={nome}
      loading="lazy"
      onError={() => setIdComErro(id)}
    />
  );
}

export default PokemonImage;
