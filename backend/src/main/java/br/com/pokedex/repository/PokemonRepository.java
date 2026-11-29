package br.com.pokedex.repository;

import br.com.pokedex.model.Pokemon;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PokemonRepository extends MongoRepository<Pokemon, Integer> {

    /** Busca por parte do nome, sem diferenciar maiúsculas/minúsculas. */
    List<Pokemon> findByNameContainingIgnoreCase(String name);

    /** Pokémon que possuem o tipo informado. */
    List<Pokemon> findByTypes(String type);

    List<Pokemon> findByNameContainingIgnoreCaseAndTypes(String name, String type);

    boolean existsByNameIgnoreCase(String name);

    /** Maior ID cadastrado (usado para gerar o próximo ID). */
    Optional<Pokemon> findFirstByOrderByIdDesc();
}
