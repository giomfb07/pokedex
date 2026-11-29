import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SortSelect from "./components/SortSelect";
import TypeFilter from "./components/TypeFilter";
import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";
import TrainerList from "./components/TrainerList";
import PokemonForm from "./components/PokemonForm";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { filtrarPokemon, ordenarPokemon } from "./services/pokedex";
import {
  listarPokemons,
  listarTipos,
  listarTreinadores,
  cadastrarPokemon,
  atualizarPokemon,
  excluirPokemon,
} from "./services/api";
import "./css/App.css";

function App() {
  // ---------- DADOS DA API (Spring Boot + MongoDB) ----------
  const [pokemons, setPokemons] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [treinadores, setTreinadores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroApi, setErroApi] = useState("");

  async function carregarDados() {
    setCarregando(true);
    setErroApi("");
    try {
      const [listaPokemons, listaTipos, listaTreinadores] = await Promise.all([
        listarPokemons(),
        listarTipos(),
        listarTreinadores(),
      ]);
      setPokemons(listaPokemons);
      setTipos(listaTipos.filter((t) => t.name !== "Typeless")); // "Typeless" não é usado
      setTreinadores(listaTreinadores);
    } catch (e) {
      setErroApi(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  // ---------- ESTADOS (useState) ----------

  const [busca, setBusca] = useState("");             
  const [tipo, setTipo] = useState("todos");          
  const [ordem, setOrdem] = useState("id");          
  const [soFavoritos, setSoFavoritos] = useState(false); 
  const [selecionado, setSelecionado] = useState(null);  
  const [aba, setAba] = useState("pokedex");          
  const [formulario, setFormulario] = useState(null);   

  const [favoritos, setFavoritos] = useLocalStorage("pokedex-favoritos", []);

  // ---------- ESTADOS DERIVADOS ----------
  const filtrados = filtrarPokemon(pokemons, busca, tipo, soFavoritos ? favoritos : null);
  const pokemonExibidos = ordenarPokemon(filtrados, ordem);

  // ---------- FUNÇÕES DE EVENTOS ----------

  function alternarFavorito(id) {
    setFavoritos((atuais) =>
      atuais.includes(id) ? atuais.filter((f) => f !== id) : [...atuais, id]
    );
  }

  async function salvarPokemon(dados) {
    const editando = formulario.pokemon !== null;
    const salvo = editando
      ? await atualizarPokemon(formulario.pokemon.id, dados)
      : await cadastrarPokemon(dados);

    setPokemons((atuais) =>
      editando ? atuais.map((p) => (p.id === salvo.id ? salvo : p)) : [...atuais, salvo]
    );
    setSelecionado(salvo); 
    setFormulario(null);
  }

  async function removerPokemon(pokemon) {
    await excluirPokemon(pokemon.id);
    setPokemons((atuais) => atuais.filter((p) => p.id !== pokemon.id));
    setFavoritos((atuais) => atuais.filter((f) => f !== pokemon.id));
    setTreinadores((atuais) =>
      atuais.map((t) => ({ ...t, pokemonIds: t.pokemonIds.filter((id) => id !== pokemon.id) }))
    );
    setSelecionado(null);
  }

  const mensagemVazia =
    soFavoritos && favoritos.length === 0
      ? "Você ainda não tem favoritos. Toque no ♡ de um Pokémon para adicioná-lo."
      : "Nenhum Pokémon encontrado. Tente outro nome, número ou tipo.";

  return (
    <div className="app">
      <Header aba={aba} onMudarAba={setAba} />

      {carregando ? (
        <p className="aviso" role="status">Carregando Pokémon...</p>
      ) : erroApi ? (
        <div className="aviso" role="alert">
          <p>{erroApi}</p>
          <button className="botao ativo" onClick={carregarDados}>Tentar novamente</button>
        </div>
      ) : aba === "pokedex" ? (
        <main>
          <div className="controles">
            <SearchBar valor={busca} onChange={setBusca} />
            <SortSelect valor={ordem} onChange={setOrdem} />
            <button
              className={soFavoritos ? "botao ativo" : "botao"}
              aria-pressed={soFavoritos}
              onClick={() => setSoFavoritos(!soFavoritos)}
            >
              ♥ Favoritos ({favoritos.length})
            </button>
            <button className="botao novo" onClick={() => setFormulario({ pokemon: null })}>
              ➕ Novo Pokémon
            </button>
          </div>

          <TypeFilter tipos={tipos} valor={tipo} onChange={setTipo} />

          <p className="contador" aria-live="polite">
            {pokemonExibidos.length} Pokémon
          </p>

          <PokemonList
            lista={pokemonExibidos}
            favoritos={favoritos}
            mensagemVazia={mensagemVazia}
            onSelecionar={setSelecionado}
            onFavoritar={alternarFavorito}
          />
        </main>
      ) : (
        <main>
          <TrainerList treinadores={treinadores} pokemons={pokemons} onSelecionar={setSelecionado} />
        </main>
      )}

      {selecionado && !formulario && (
        <PokemonDetails
          pokemon={selecionado}
          favorito={favoritos.includes(selecionado.id)}
          treinadores={treinadores}
          onFavoritar={alternarFavorito}
          onEditar={(p) => setFormulario({ pokemon: p })}
          onExcluir={removerPokemon}
          onFechar={() => setSelecionado(null)}
        />
      )}
      {formulario && (
        <PokemonForm
          pokemon={formulario.pokemon}
          tipos={tipos}
          onSalvar={salvarPokemon}
          onFechar={() => setFormulario(null)}
        />
      )}
    </div>
  );
}

export default App;
