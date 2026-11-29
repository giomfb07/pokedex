package br.com.pokedex.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

/** Documento da coleção "pokemons". O número da Pokédex é usado como _id. */
@Document(collection = "pokemons")
public class Pokemon {

    @Id
    @Positive(message = "id deve ser um número positivo")
    private Integer id;

    @NotBlank(message = "name é obrigatório")
    @Size(max = 40, message = "name deve ter no máximo 40 caracteres")
    private String name;

    @NotNull(message = "hp é obrigatório") @Min(value = 1, message = "hp deve estar entre 1 e 255") @Max(value = 255, message = "hp deve estar entre 1 e 255")
    private Integer hp;

    @NotNull(message = "attack é obrigatório") @Min(value = 1, message = "attack deve estar entre 1 e 255") @Max(value = 255, message = "attack deve estar entre 1 e 255")
    private Integer attack;

    @NotNull(message = "defense é obrigatório") @Min(value = 1, message = "defense deve estar entre 1 e 255") @Max(value = 255, message = "defense deve estar entre 1 e 255")
    private Integer defense;

    @NotNull(message = "specialAttack é obrigatório") @Min(value = 1, message = "specialAttack deve estar entre 1 e 255") @Max(value = 255, message = "specialAttack deve estar entre 1 e 255")
    private Integer specialAttack;

    @NotNull(message = "specialDefense é obrigatório") @Min(value = 1, message = "specialDefense deve estar entre 1 e 255") @Max(value = 255, message = "specialDefense deve estar entre 1 e 255")
    private Integer specialDefense;

    @NotNull(message = "speed é obrigatório") @Min(value = 1, message = "speed deve estar entre 1 e 255") @Max(value = 255, message = "speed deve estar entre 1 e 255")
    private Integer speed;

    /** Nomes dos tipos (ex.: ["Grass", "Poison"]). Pode ser vazia (o Mew não tem tipo no script). */
    @Size(max = 2, message = "um Pokémon pode ter no máximo 2 tipos")
    private List<String> types = new ArrayList<>();

    public Pokemon() {
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getHp() { return hp; }
    public void setHp(Integer hp) { this.hp = hp; }

    public Integer getAttack() { return attack; }
    public void setAttack(Integer attack) { this.attack = attack; }

    public Integer getDefense() { return defense; }
    public void setDefense(Integer defense) { this.defense = defense; }

    public Integer getSpecialAttack() { return specialAttack; }
    public void setSpecialAttack(Integer specialAttack) { this.specialAttack = specialAttack; }

    public Integer getSpecialDefense() { return specialDefense; }
    public void setSpecialDefense(Integer specialDefense) { this.specialDefense = specialDefense; }

    public Integer getSpeed() { return speed; }
    public void setSpeed(Integer speed) { this.speed = speed; }

    public List<String> getTypes() { return types; }
    public void setTypes(List<String> types) { this.types = types == null ? new ArrayList<>() : types; }
}
