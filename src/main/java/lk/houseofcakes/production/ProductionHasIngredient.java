package lk.houseofcakes.production;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "production_has_ingredient")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class ProductionHasIngredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "required_qty")
    @NotNull
    private BigDecimal required_qty;

    @Column(name = "available_qty")
    @NotNull
    private BigDecimal available_qty;

    @ManyToOne  // relationship format
    @JoinColumn(name = "production_id", referencedColumnName = "id")  // join column condition
    @JsonIgnore                  //recursion ekak generate wena nisa porder block karanawa
    private Production production_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_id", referencedColumnName = "id")  // join column condition
    private Ingredient ingredient_id;

}
