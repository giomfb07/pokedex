import { corDoTipo, corTextoDoTipo } from "../services/cores";

function TypeBadge({ nome }) {
  const cor = corDoTipo(nome);
  return (
    <span className="tipo" style={{ background: cor, color: corTextoDoTipo(cor) }}>
      {nome}
    </span>
  );
}

export default TypeBadge;
