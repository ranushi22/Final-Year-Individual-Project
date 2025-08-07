package lk.houseofcakes.ingredient_receivenote;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "ingredient_receive_note_has_ingredient")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngredientReceiveNoteHasIngredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "unit_price")
    @NotNull
    private BigDecimal unit_price;

    @Column(name = "quantity")
    @NotNull
    private BigDecimal quantity;

    @Column(name = "line_price")
    @NotNull
    private BigDecimal line_price;

    @Column(name = "exp_date")
    private LocalDate exp_date;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_receive_note_id", referencedColumnName = "id")  // join column condition
    @JsonIgnore
    private IngredientReceiveNote ingredient_receive_note_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_id", referencedColumnName = "id")  // join column condition
    private Ingredient ingredient_id;

}
