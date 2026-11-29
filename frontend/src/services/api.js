// Comunicação com o backend Spring Boot (API REST). É a ÚNICA parte do front que faz requisições.
// O endereço da API vem da variável VITE_API_URL (arquivo .env do frontend); por padrão, a API local.
const BASE = (import.meta.env.VITE_API_URL || "http://localhost:8080/api").replace(/\/$/, "");

// Faz a requisição e devolve o JSON. Se a API responder com erro, lança um Error com a mensagem dela.
async function requisicao(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${BASE}${caminho}`, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está rodando.");
  }

  if (!resposta.ok) {
    let mensagem = `Erro ${resposta.status} ao falar com a API.`;
    try {
      const corpo = await resposta.json();
      if (corpo.message) mensagem = corpo.errors?.length ? `${corpo.message}: ${corpo.errors.join("; ")}` : corpo.message;
    } catch {
      /* resposta sem JSON: mantém a mensagem padrão */
    }
    throw new Error(mensagem);
  }
  return resposta.status === 204 ? null : resposta.json();
}

export const listarPokemons = () => requisicao("/pokemons");
export const listarTipos = () => requisicao("/types");
export const listarTreinadores = () => requisicao("/trainers");

export const cadastrarPokemon = (pokemon) =>
  requisicao("/pokemons", { method: "POST", body: JSON.stringify(pokemon) });

export const atualizarPokemon = (id, pokemon) =>
  requisicao(`/pokemons/${id}`, { method: "PUT", body: JSON.stringify(pokemon) });

export const excluirPokemon = (id) => requisicao(`/pokemons/${id}`, { method: "DELETE" });
