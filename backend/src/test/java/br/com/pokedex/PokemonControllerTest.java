package br.com.pokedex;

import br.com.pokedex.controller.PokemonController;
import br.com.pokedex.exception.NotFoundException;
import br.com.pokedex.model.Pokemon;
import br.com.pokedex.service.PokemonService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PokemonController.class)
class PokemonControllerTest {

    @Autowired MockMvc mvc;
    @MockBean PokemonService service;

    private Pokemon pikachu() {
        Pokemon p = new Pokemon();
        p.setId(25); p.setName("Pikachu");
        p.setHp(35); p.setAttack(55); p.setDefense(30);
        p.setSpecialAttack(50); p.setSpecialDefense(40); p.setSpeed(90);
        p.setTypes(List.of("Electric"));
        return p;
    }

    @Test
    void listaPokemons() throws Exception {
        when(service.listar(null, null)).thenReturn(List.of(pikachu()));
        mvc.perform(get("/api/pokemons"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Pikachu"))
                .andExpect(jsonPath("$[0].types[0]").value("Electric"));
    }

    @Test
    void idInexistenteRetorna404() throws Exception {
        when(service.buscarPorId(999)).thenThrow(new NotFoundException("Pokémon com id 999 não encontrado"));
        mvc.perform(get("/api/pokemons/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Pokémon com id 999 não encontrado"));
    }

    @Test
    void cadastroValidoRetorna201() throws Exception {
        when(service.criar(any(Pokemon.class))).thenReturn(pikachu());
        mvc.perform(post("/api/pokemons").contentType(MediaType.APPLICATION_JSON).content("""
                {"name":"Pikachu","hp":35,"attack":55,"defense":30,"specialAttack":50,"specialDefense":40,"speed":90,"types":["Electric"]}
                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(25));
    }

    @Test
    void cadastroInvalidoRetorna400() throws Exception {
        mvc.perform(post("/api/pokemons").contentType(MediaType.APPLICATION_JSON).content("""
                {"name":"","hp":999}
                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors").isNotEmpty());
    }
}
