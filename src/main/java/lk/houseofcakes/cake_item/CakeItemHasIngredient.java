package lk.houseofcakes.cake_item;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Data
@Table(name = "cake_item_has_ingredient")
@NoArgsConstructor
@AllArgsConstructor

public class CakeItemHasIngredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "quantity")
    @NotNull
    private BigDecimal quantity;

    @Column(name = "unit_price")
    @NotNull
    private BigDecimal unit_price;

    @Column(name = "line_price")
    @NotNull
    private BigDecimal line_price;

    @ManyToOne  // relationship format
    @JoinColumn(name = "cake_item_id", referencedColumnName = "id")  // join column condition
    @JsonIgnore
    private CakeItem cake_item_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_id", referencedColumnName = "id")  // join column condition
    private Ingredient ingredient_id;

}
