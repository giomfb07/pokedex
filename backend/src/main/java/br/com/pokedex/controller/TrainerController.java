package br.com.pokedex.controller;

import br.com.pokedex.exception.NotFoundException;
import br.com.pokedex.model.Trainer;
import br.com.pokedex.repository.TrainerRepository;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    private final TrainerRepository repository;

    public TrainerController(TrainerRepository repository) {
        this.repository = repository;
    }

    /** GET /api/trainers */
    @GetMapping
    public List<Trainer> listar() {
        return repository.findAll(Sort.by("id"));
    }

    /** GET /api/trainers/{id} */
    @GetMapping("/{id}")
    public Trainer buscar(@PathVariable Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Treinador com id " + id + " não encontrado"));
    }
}
