package br.com.pokedex.controller;

import br.com.pokedex.model.Pokemon;
import br.com.pokedex.service.PokemonService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/pokemons")
public class PokemonController {

    private final PokemonService service;

    public PokemonController(PokemonService service) {
        this.service = service;
    }

    /** GET /api/pokemons  (opcional: ?name=pika&type=Electric) */
    @GetMapping
    public List<Pokemon> listar(@RequestParam(required = false) String name,
                                @RequestParam(required = false) String type) {
        return service.listar(name, type);
    }

    /** GET /api/pokemons/{id} */
    @GetMapping("/{id}")
    public Pokemon buscar(@PathVariable Integer id) {
        return service.buscarPorId(id);
    }

    /** POST /api/pokemons -> 201 Created + Location */
    @PostMapping
    public ResponseEntity<Pokemon> criar(@Valid @RequestBody Pokemon pokemon) {
        Pokemon criado = service.criar(pokemon);
        URI local = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(criado.getId()).toUri();
        return ResponseEntity.created(local).body(criado);
    }

    /** PUT /api/pokemons/{id} */
    @PutMapping("/{id}")
    public Pokemon atualizar(@PathVariable Integer id, @Valid @RequestBody Pokemon pokemon) {
        return service.atualizar(id, pokemon);
    }

    /** DELETE /api/pokemons/{id} -> 204 No Content */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remover(@PathVariable Integer id) {
        service.remover(id);
    }
}
