import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SQL = (RAIZ / "Script_Pokedex.sql").read_text(encoding="utf-8")
SAIDA = RAIZ / "backend" / "src" / "main" / "resources" / "seed"


def linhas_insert(tabela):
    """Devolve as linhas de valores '(...)' do INSERT INTO <tabela>."""
    bloco = re.search(rf"INSERT INTO {tabela}\s*\(.*?\)\s*VALUES(.*?);", SQL, re.S | re.I).group(1)
    return re.findall(r"^\s*\((.*)\),?\s*$", bloco, re.M)


def valores(linha):
    """Converte uma linha '1, 'Nome', 5' em [1, 'Nome', 5], respeitando '' (aspas escapada) dentro de textos."""
    saida = []
    for texto, numero in re.findall(r"'((?:[^']|'')*)'|\s*(-?\d+)\s*", linha):
        saida.append(int(numero) if numero else texto.replace("''", "'"))
    return saida


tipos = {v[0]: v[1] for v in map(valores, linhas_insert("Types"))}

tipos_do_pokemon = {}
for pid, tid in map(valores, linhas_insert("Rel_Pokemon_Type")):
    tipos_do_pokemon.setdefault(pid, []).append(tipos[tid])

pokemons = []
for pid, nome, hp, atk, df, spa, spd, spe in map(valores, linhas_insert("Pokemon")):
    pokemons.append({
        "id": pid, "name": nome,
        "hp": hp, "attack": atk, "defense": df,
        "specialAttack": spa, "specialDefense": spd, "speed": spe,
        "types": tipos_do_pokemon.get(pid, []),
    })

pokemon_do_treinador = {}
for tid, pid in map(valores, linhas_insert("Rel_Trainer_Pokemon")):
    pokemon_do_treinador.setdefault(tid, []).append(pid)

treinadores = [
    {"id": tid, "name": nome, "badges": badges, "pokemonIds": pokemon_do_treinador.get(tid, [])}
    for tid, nome, badges in map(valores, linhas_insert("Trainers"))
]

lista_tipos = [{"id": i, "name": n} for i, n in tipos.items()]

SAIDA.mkdir(parents=True, exist_ok=True)
for nome, dados in [("pokemons", pokemons), ("types", lista_tipos), ("trainers", treinadores)]:
    (SAIDA / f"{nome}.json").write_text(json.dumps(dados, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{nome}.json: {len(dados)} documentos")
