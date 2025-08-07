package lk.houseofcakes.purchase_order;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "purchase_order_has_ingredient")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class PurchaseOrderHasIngredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "unit_price")
    @NotNull
    private BigDecimal unit_price;

    @Column(name = "quantity")
    @NotNull
    private String quantity;

    @Column(name = "line_price")
    @NotNull
    private BigDecimal line_price;

    @ManyToOne  // relationship format
    @JoinColumn(name = "purchase_id", referencedColumnName = "id")  // join column condition
    @JsonIgnore                  //recursion ekak generate wena nisa porder block karanawa
    private PurchaseOrder purchase_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_id", referencedColumnName = "id")  // join column condition
    private Ingredient ingredient_id;

}
