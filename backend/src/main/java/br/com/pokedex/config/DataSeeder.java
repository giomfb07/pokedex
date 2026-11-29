package br.com.pokedex.config;

import br.com.pokedex.model.Pokemon;
import br.com.pokedex.model.PokemonType;
import br.com.pokedex.model.Trainer;
import br.com.pokedex.repository.PokemonRepository;
import br.com.pokedex.repository.TrainerRepository;
import br.com.pokedex.repository.TypeRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

/**
 * Popula o MongoDB na primeira execução com os dados do Script_Pokedex.sql
 * (convertidos para JSON em resources/seed/ pelo script scripts/gerar_seed.py).
 * Só preenche coleções que estão VAZIAS, então reiniciar a API não apaga nem duplica nada.
 */
@Configuration
public class DataSeeder {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Bean
    CommandLineRunner popularBanco(@Value("${app.seed.enabled}") boolean ativo,
                                   ObjectMapper mapper,
                                   PokemonRepository pokemons,
                                   TypeRepository types,
                                   TrainerRepository trainers) {
        return args -> {
            if (!ativo) {
                return;
            }
            carregar("types", new TypeReference<List<PokemonType>>() {}, mapper, types);
            carregar("pokemons", new TypeReference<List<Pokemon>>() {}, mapper, pokemons);
            carregar("trainers", new TypeReference<List<Trainer>>() {}, mapper, trainers);
        };
    }

    private <T> void carregar(String colecao, TypeReference<List<T>> tipo, ObjectMapper mapper,
                              MongoRepository<T, Integer> repositorio) throws IOException {
        if (repositorio.count() > 0) {
            log.info("Coleção '{}' já possui dados; carga inicial ignorada.", colecao);
            return;
        }
        try (InputStream in = new ClassPathResource("seed/" + colecao + ".json").getInputStream()) {
            List<T> docs = mapper.readValue(in, tipo);
            repositorio.saveAll(docs);
            log.info("Coleção '{}' populada com {} documentos.", colecao, docs.size());
        }
    }
}
