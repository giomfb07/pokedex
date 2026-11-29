package br.com.pokedex.service;

import br.com.pokedex.exception.BadRequestException;
import br.com.pokedex.exception.ConflictException;
import br.com.pokedex.exception.NotFoundException;
import br.com.pokedex.model.Pokemon;
import br.com.pokedex.model.PokemonType;
import br.com.pokedex.model.Trainer;
import br.com.pokedex.repository.PokemonRepository;
import br.com.pokedex.repository.TrainerRepository;
import br.com.pokedex.repository.TypeRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/** Regras de negócio dos Pokémon. */
@Service
public class PokemonService {

    private final PokemonRepository pokemonRepository;
    private final TypeRepository typeRepository;
    private final TrainerRepository trainerRepository;

    public PokemonService(PokemonRepository pokemonRepository,
                          TypeRepository typeRepository,
                          TrainerRepository trainerRepository) {
        this.pokemonRepository = pokemonRepository;
        this.typeRepository = typeRepository;
        this.trainerRepository = trainerRepository;
    }

    /** Lista os Pokémon, com filtros opcionais por parte do nome e/ou por tipo. Ordenado pelo ID. */
    public List<Pokemon> listar(String name, String type) {
        boolean temNome = name != null && !name.isBlank();
        boolean temTipo = type != null && !type.isBlank();
        List<Pokemon> lista;

        if (temNome && temTipo) {
            lista = pokemonRepository.findByNameContainingIgnoreCaseAndTypes(name.trim(), nomeDoTipo(type));
        } else if (temNome) {
            lista = pokemonRepository.findByNameContainingIgnoreCase(name.trim());
        } else if (temTipo) {
            lista = pokemonRepository.findByTypes(nomeDoTipo(type));
        } else {
            lista = pokemonRepository.findAll();
        }
        return lista.stream().sorted(Comparator.comparing(Pokemon::getId)).toList();
    }

    public Pokemon buscarPorId(Integer id) {
        return pokemonRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Pokémon com id " + id + " não encontrado"));
    }

    public Pokemon criar(Pokemon pokemon) {
        if (pokemon.getId() == null) {
            // sem ID informado: usa o próximo número da Pokédex
            pokemon.setId(pokemonRepository.findFirstByOrderByIdDesc().map(p -> p.getId() + 1).orElse(1));
        } else if (pokemonRepository.existsById(pokemon.getId())) {
            throw new ConflictException("Já existe um Pokémon com id " + pokemon.getId());
        }
        if (pokemonRepository.existsByNameIgnoreCase(pokemon.getName().trim())) {
            throw new ConflictException("Já existe um Pokémon chamado " + pokemon.getName().trim());
        }
        normalizar(pokemon);
        return pokemonRepository.save(pokemon);
    }

    public Pokemon atualizar(Integer id, Pokemon dados) {
        Pokemon existente = buscarPorId(id);

        if (dados.getId() != null && !dados.getId().equals(id)) {
            throw new BadRequestException("O id do corpo (" + dados.getId() + ") é diferente do id da URL (" + id + ")");
        }
        boolean nomeMudou = !existente.getName().equalsIgnoreCase(dados.getName().trim());
        if (nomeMudou && pokemonRepository.existsByNameIgnoreCase(dados.getName().trim())) {
            throw new ConflictException("Já existe um Pokémon chamado " + dados.getName().trim());
        }

        dados.setId(id);
        normalizar(dados);
        return pokemonRepository.save(dados);
    }

    /** Remove o Pokémon e também tira o ID dele da lista de cada treinador que o possui. */
    public void remover(Integer id) {
        buscarPorId(id);
        for (Trainer t : trainerRepository.findByPokemonIds(id)) {
            t.setPokemonIds(new ArrayList<>(t.getPokemonIds().stream().filter(p -> !p.equals(id)).toList()));
            trainerRepository.save(t);
        }
        pokemonRepository.deleteById(id);
    }

    // ---------- auxiliares ----------

    /** Limpa o nome e confere se os tipos existem (grava com a grafia oficial, ex.: "fire" -> "Fire"). */
    private void normalizar(Pokemon p) {
        p.setName(p.getName().trim());

        Map<String, String> oficiais = typeRepository.findAll().stream()
                .map(PokemonType::getName)
                .collect(Collectors.toMap(String::toLowerCase, Function.identity(), (a, b) -> a));

        List<String> tipos = new ArrayList<>();
        for (String t : p.getTypes()) {
            String oficial = t == null ? null : oficiais.get(t.trim().toLowerCase());
            if (oficial == null || oficial.equalsIgnoreCase("Typeless")) {
                throw new BadRequestException("Tipo inválido: " + t);
            }
            if (!tipos.contains(oficial)) {
                tipos.add(oficial);
            }
        }
        p.setTypes(tipos);
    }

    /** Converte "fire" em "Fire" quando o tipo existe (para o filtro funcionar sem depender de maiúsculas). */
    private String nomeDoTipo(String type) {
        return typeRepository.findAll().stream()
                .map(PokemonType::getName)
                .filter(n -> n.equalsIgnoreCase(type.trim()))
                .findFirst()
                .orElse(type.trim());
    }
}
