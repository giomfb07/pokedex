package br.com.pokedex;

import br.com.pokedex.exception.BadRequestException;
import br.com.pokedex.exception.ConflictException;
import br.com.pokedex.exception.NotFoundException;
import br.com.pokedex.model.Pokemon;
import br.com.pokedex.model.PokemonType;
import br.com.pokedex.repository.PokemonRepository;
import br.com.pokedex.repository.TrainerRepository;
import br.com.pokedex.repository.TypeRepository;
import br.com.pokedex.service.PokemonService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PokemonServiceTest {

    @Mock PokemonRepository pokemons;
    @Mock TypeRepository types;
    @Mock TrainerRepository trainers;

    PokemonService service;

    @BeforeEach
    void preparar() {
        service = new PokemonService(pokemons, types, trainers);
        lenient().when(types.findAll()).thenReturn(List.of(
                new PokemonType(0, "Typeless"), new PokemonType(2, "Fire"), new PokemonType(10, "Flying")));
        lenient().when(pokemons.save(any(Pokemon.class))).thenAnswer(i -> i.getArgument(0));
    }

    private Pokemon novo(Integer id, String nome, String... tipos) {
        Pokemon p = new Pokemon();
        p.setId(id);
        p.setName(nome);
        p.setHp(10); p.setAttack(10); p.setDefense(10);
        p.setSpecialAttack(10); p.setSpecialDefense(10); p.setSpeed(10);
        p.setTypes(new java.util.ArrayList<>(List.of(tipos)));
        return p;
    }

    @Test
    void criarSemIdUsaProximoNumero() {
        when(pokemons.findFirstByOrderByIdDesc()).thenReturn(Optional.of(novo(151, "Mew")));
        Pokemon criado = service.criar(novo(null, "  Novomon ", "fire"));
        assertEquals(152, criado.getId());
        assertEquals("Novomon", criado.getName());
        assertEquals(List.of("Fire"), criado.getTypes()); // grafia oficial do tipo
    }

    @Test
    void criarComIdExistenteGeraConflito() {
        when(pokemons.existsById(25)).thenReturn(true);
        assertThrows(ConflictException.class, () -> service.criar(novo(25, "Outro")));
        verify(pokemons, never()).save(any());
    }

    @Test
    void tipoInvalidoGeraErro() {
        when(pokemons.findFirstByOrderByIdDesc()).thenReturn(Optional.empty());
        assertThrows(BadRequestException.class, () -> service.criar(novo(null, "Xmon", "Laser")));
    }

    @Test
    void buscarInexistenteGeraNotFound() {
        when(pokemons.findById(999)).thenReturn(Optional.empty());
        assertThrows(NotFoundException.class, () -> service.buscarPorId(999));
    }

    @Test
    void atualizarComIdDiferenteNaURLeNoCorpoGeraErro() {
        when(pokemons.findById(25)).thenReturn(Optional.of(novo(25, "Pikachu")));
        assertThrows(BadRequestException.class, () -> service.atualizar(25, novo(26, "Pikachu")));
    }

    @Test
    void atualizarMantemOIdDaURL() {
        when(pokemons.findById(25)).thenReturn(Optional.of(novo(25, "Pikachu")));
        Pokemon salvo = service.atualizar(25, novo(null, "Pikachu", "Fire"));
        assertEquals(25, salvo.getId());
    }

    @Test
    void removerInexistenteGeraNotFound() {
        when(pokemons.findById(999)).thenReturn(Optional.empty());
        assertThrows(NotFoundException.class, () -> service.remover(999));
    }
}
