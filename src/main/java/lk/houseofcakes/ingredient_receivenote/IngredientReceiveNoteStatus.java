package lk.houseofcakes.ingredient_receivenote;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ingredientreceivenote_status")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class IngredientReceiveNoteStatus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "name")
    @NotNull
    private String Name;
}
