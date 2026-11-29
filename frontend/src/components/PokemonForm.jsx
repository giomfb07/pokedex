import { useState } from "react";
import { useModal } from "../hooks/useModal";
import { atributos } from "../services/pokedex";

function PokemonForm({ pokemon, tipos, onSalvar, onFechar }) {
  useModal(onFechar);
  const editando = pokemon !== null;

  const [form, setForm] = useState({
    id: editando ? String(pokemon.id) : "",
    name: editando ? pokemon.name : "",
    ...Object.fromEntries(atributos.map(([chave]) => [chave, editando ? String(pokemon[chave]) : "50"])),
    tipo1: editando ? pokemon.types[0] ?? "" : "",
    tipo2: editando ? pokemon.types[1] ?? "" : "",
  });
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  function mudar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function enviar(e) {
    e.preventDefault();
    setErro("");

    if (form.tipo1 && form.tipo1 === form.tipo2) {
      setErro("Escolha dois tipos diferentes (ou deixe o segundo em branco).");
      return;
    }

    const dados = {
      name: form.name.trim(),
      ...Object.fromEntries(atributos.map(([chave]) => [chave, Number(form[chave])])),
      types: [form.tipo1, form.tipo2].filter(Boolean),
    };
    if (!editando && form.id.trim() !== "") dados.id = Number(form.id);

    setSalvando(true);
    try {
      await onSalvar(dados);
    } catch (e2) {
      setErro(e2.message);
      setSalvando(false);
    }
  }

  const titulo = editando ? `Editar ${pokemon.name}` : "Novo Pokémon";

  return (
    <div className="modal-fundo" onClick={onFechar}>
      <form
        className="modal formulario"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
        onSubmit={enviar}
      >
        <button type="button" className="fechar" onClick={onFechar} aria-label="Fechar">
          ✕
        </button>
        <h2>{titulo}</h2>

        <div className="form-grade">
          <label className="form-campo">
            Nome
            <input
              className="campo"
              type="text"
              required
              maxLength={40}
              autoFocus
              value={form.name}
              onChange={(e) => mudar("name", e.target.value)}
            />
          </label>

          <label className="form-campo">
            Número (ID){editando ? "" : " — opcional"}
            <input
              className="campo"
              type="number"
              min="1"
              placeholder={editando ? "" : "automático"}
              disabled={editando}
              value={form.id}
              onChange={(e) => mudar("id", e.target.value)}
            />
          </label>

          <label className="form-campo">
            Tipo 1
            <select className="campo" value={form.tipo1} onChange={(e) => mudar("tipo1", e.target.value)}>
              <option value="">(nenhum)</option>
              {tipos.map((t) => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </label>

          <label className="form-campo">
            Tipo 2
            <select className="campo" value={form.tipo2} onChange={(e) => mudar("tipo2", e.target.value)}>
              <option value="">(nenhum)</option>
              {tipos.map((t) => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </label>

          {atributos.map(([chave, rotulo]) => (
            <label className="form-campo" key={chave}>
              {rotulo}
              <input
                className="campo"
                type="number"
                required
                min="1"
                max="255"
                value={form[chave]}
                onChange={(e) => mudar(chave, e.target.value)}
              />
            </label>
          ))}
        </div>

        {erro && <p className="erro" role="alert">{erro}</p>}

        <div className="acoes form-acoes">
          <button type="submit" className="botao ativo" disabled={salvando}>
            {salvando ? "Salvando..." : editando ? "Salvar alterações" : "Cadastrar"}
          </button>
          <button type="button" className="botao" onClick={onFechar} disabled={salvando}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default PokemonForm;
