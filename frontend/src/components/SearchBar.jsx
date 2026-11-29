
function SearchBar({ valor, onChange }) {
  return (
    <input
      className="campo busca"
      aria-label="Pesquisar Pokémon por nome ou ID"
      type="text"
      placeholder="Pesquisar Pokémon (nome ou ID)..."
      value={valor}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
